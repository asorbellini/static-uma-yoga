#!/usr/bin/env node
/**
 * Gallery photo pipeline for the "Ultimi eventi" carousel.
 *
 *   npm run photos:add -- <file-or-folder> [...]
 *     Converts each input into LRxxfull.webp (longest side 2560px, q82) and
 *     LRxx400px.webp (longest side 400px, q80) inside src/assets/images/LastRetreats,
 *     using the next free LR number, and appends { id, alt: "" } to src/data/gallery.json.
 *     Existing LR files are never overwritten.
 *
 *   npm run photos:optimize
 *     Re-encodes existing LR*full.webp files whose longest side is > 2560px or whose
 *     size is > 1MB. A file is replaced only when the re-encoded result is smaller.
 */
import { existsSync } from "node:fs"
import { readdir, readFile, rename, stat, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const IMAGES_DIR = path.join(ROOT, "src", "assets", "images", "LastRetreats")
const GALLERY_JSON = path.join(ROOT, "src", "data", "gallery.json")

// Avoid libvips keeping file handles open (blocks replacing files on Windows).
sharp.cache(false)

const FULL_MAX_SIDE = 2560
const FULL_QUALITY = 82
// Existing thumbnails are 400px on their longest side (400x267 / 267x400).
const THUMB_MAX_SIDE = 400
const THUMB_QUALITY = 80
const REOPTIMIZE_MIN_BYTES = 1024 * 1024

const BASE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]
// HEIC/HEIF decoding depends on the libvips build bundled with sharp.
const heifSuffixes = sharp.format.heif?.input?.fileSuffix ?? []
const HEIC_EXTENSIONS = [".heic", ".heif"]
const SUPPORTED_EXTENSIONS = new Set([
  ...BASE_EXTENSIONS,
  ...HEIC_EXTENSIONS.filter((ext) => heifSuffixes.includes(ext)),
])

const LR_FILE_PATTERN = /^LR(\d+)(?:full|400px)\.webp$/
const LR_FULL_PATTERN = /^LR(\d+)full\.webp$/

const formatBytes = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${Math.round(bytes / 1024)} KB`

const naturalSort = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })

const formatId = (number) => `LR${String(number).padStart(2, "0")}`

async function readGallery() {
  return JSON.parse(await readFile(GALLERY_JSON, "utf8"))
}

async function writeGallery(entries) {
  await writeFile(GALLERY_JSON, `${JSON.stringify(entries, null, 2)}\n`)
}

async function collectInputs(args) {
  const files = []
  for (const arg of args) {
    const inputPath = path.resolve(arg)
    if (!existsSync(inputPath)) {
      console.warn(`! Not found, skipped: ${arg}`)
      continue
    }
    const info = await stat(inputPath)
    if (info.isDirectory()) {
      const names = (await readdir(inputPath)).sort(naturalSort)
      for (const name of names) {
        const ext = path.extname(name).toLowerCase()
        if (SUPPORTED_EXTENSIONS.has(ext)) {
          files.push(path.join(inputPath, name))
        } else if (HEIC_EXTENSIONS.includes(ext)) {
          console.warn(`! HEIC/HEIF is not supported by this sharp build, skipped: ${name}`)
        }
      }
    } else if (SUPPORTED_EXTENSIONS.has(path.extname(inputPath).toLowerCase())) {
      files.push(inputPath)
    } else {
      console.warn(`! Unsupported format, skipped: ${arg}`)
    }
  }
  // Process in sorted order and drop duplicates passed more than once.
  return [...new Set(files)].sort(naturalSort)
}

async function nextFreeNumber(gallery) {
  const fromFiles = (await readdir(IMAGES_DIR))
    .map((name) => name.match(LR_FILE_PATTERN))
    .filter(Boolean)
    .map((match) => Number(match[1]))
  const fromGallery = gallery
    .map(({ id }) => /^LR(\d+)$/.exec(id))
    .filter(Boolean)
    .map((match) => Number(match[1]))
  return Math.max(0, ...fromFiles, ...fromGallery) + 1
}

const encodeFull = (input) =>
  sharp(input)
    .rotate()
    .resize({ width: FULL_MAX_SIDE, height: FULL_MAX_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: FULL_QUALITY })
    .toBuffer({ resolveWithObject: true })

const encodeThumb = (input) =>
  sharp(input)
    .rotate()
    .resize({ width: THUMB_MAX_SIDE, height: THUMB_MAX_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: THUMB_QUALITY })
    .toBuffer({ resolveWithObject: true })

async function addPhotos(args) {
  const inputs = await collectInputs(args)
  if (inputs.length === 0) {
    console.error("No supported images found.")
    console.error("Usage: npm run photos:add -- <file-or-folder> [...]")
    console.error(`Supported: ${[...SUPPORTED_EXTENSIONS].join(", ")}`)
    process.exitCode = 1
    return
  }

  const gallery = await readGallery()
  let number = await nextFreeNumber(gallery)
  const added = []

  for (const input of inputs) {
    const id = formatId(number)
    const fullPath = path.join(IMAGES_DIR, `${id}full.webp`)
    const thumbPath = path.join(IMAGES_DIR, `${id}400px.webp`)
    try {
      const [full, thumb] = await Promise.all([encodeFull(input), encodeThumb(input)])
      // "wx" fails if the file already exists: LR files are never overwritten.
      await writeFile(fullPath, full.data, { flag: "wx" })
      try {
        await writeFile(thumbPath, thumb.data, { flag: "wx" })
      } catch (error) {
        await unlink(fullPath)
        throw error
      }
      gallery.push({ id, alt: "" })
      await writeGallery(gallery)
      added.push({ id, input, full, thumb })
      number += 1
    } catch (error) {
      console.error(`x ${path.basename(input)}: ${error.message}`)
      process.exitCode = 1
      if (error.code === "EEXIST") number += 1
    }
  }

  if (added.length === 0) return
  console.log(`\nAdded ${added.length} photo(s):`)
  for (const { id, input, full, thumb } of added) {
    console.log(
      `  ${id}  ${path.basename(input)}  ->  full ${full.info.width}x${full.info.height} ${formatBytes(full.data.length)}, ` +
        `thumb ${thumb.info.width}x${thumb.info.height} ${formatBytes(thumb.data.length)}`,
    )
  }
  console.log(`\nNext steps:`)
  console.log(`  1. Fill in the "alt" texts (in Italian) for ${added.map((a) => a.id).join(", ")} in src/data/gallery.json`)
  console.log(`  2. Add the English and Spanish "alt" texts in src/data/i18n/{en,es}/gallery.json (keyed by id; Italian is shown until then)`)
  console.log(`  3. Reorder the entries in src/data/gallery.json if desired (array order = carousel order)`)
}

async function reoptimize() {
  const names = (await readdir(IMAGES_DIR)).filter((name) => LR_FULL_PATTERN.test(name)).sort(naturalSort)
  let totalBefore = 0
  let totalAfter = 0
  let replaced = 0

  for (const name of names) {
    const filePath = path.join(IMAGES_DIR, name)
    const source = await readFile(filePath)
    const before = source.length
    const { width, height } = await sharp(source).metadata()
    totalBefore += before

    if (Math.max(width, height) <= FULL_MAX_SIDE && before <= REOPTIMIZE_MIN_BYTES) {
      totalAfter += before
      continue
    }

    const tempPath = `${filePath}.tmp`
    const info = await sharp(source)
      .rotate()
      .resize({ width: FULL_MAX_SIDE, height: FULL_MAX_SIDE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: FULL_QUALITY })
      .toFile(tempPath)
    const after = (await stat(tempPath)).size

    if (after < before) {
      await rename(tempPath, filePath)
      totalAfter += after
      replaced += 1
      console.log(
        `  ${name}  ${width}x${height} ${formatBytes(before)}  ->  ${info.width}x${info.height} ${formatBytes(after)}`,
      )
    } else {
      await unlink(tempPath)
      totalAfter += before
      console.log(`  ${name}  kept (re-encoded ${formatBytes(after)} >= ${formatBytes(before)})`)
    }
  }

  console.log(
    `\nReplaced ${replaced}/${names.length} full-size files. Total: ${formatBytes(totalBefore)} -> ${formatBytes(totalAfter)}`,
  )
}

const args = process.argv.slice(2)
if (args.includes("--reoptimize")) {
  await reoptimize()
} else if (args.length === 0 || args.includes("--help")) {
  console.log("Usage: npm run photos:add -- <file-or-folder> [...]")
  console.log("       npm run photos:optimize")
  process.exitCode = args.length === 0 ? 1 : 0
} else {
  await addPhotos(args)
}
