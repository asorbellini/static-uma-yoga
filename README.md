# UMĀ Yoga Project 🧘‍♀️

Un espacio sagrado de crecimiento y evolución personal a través de yoga, retreats y workshops transformativos.

## 🚀 Características

- **Navakaraṇa Vinyāsa**: Práctica de yoga transformativa
- **Anubhūti**: Experiencias somáticas y expresivas
- **Retreats**: Inmersiones profundas en la naturaleza
- **Workshops**: Sesiones intensivas de crecimiento personal
- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Performance**: Código optimizado

## 🛠️ Tecnologías

- **Frontend**: React 18 + Vite 6
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM 6
- **Build**: Vite 
- **Deploy**: Vercel 

## 🎯 Optimizaciones Implementadas

### Performance
- ✅ Throttling en event listeners (scroll, resize)
- ✅ Lazy loading de componentes
- ✅ Optimización de fuentes con `font-display: swap`
- ✅ Chunking inteligente de bundles
- ✅ Compresión gzip/brotli

### SEO
- ✅ Meta tags optimizados
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Meta description mejorada
- ✅ Keywords relevantes

### Accesibilidad
- ✅ Alt text descriptivos
- ✅ Aria labels apropiados
- ✅ Contraste optimizado
- ✅ Navegación por teclado

### Seguridad
- ✅ Headers de seguridad en Vercel
- ✅ CSP headers
- ✅ XSS protection
- ✅ Frame options

## 🌐 Estructura del Proyecto

```
uma/
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── pages/         # Páginas de la aplicación
│   ├── assets/        # Imágenes, videos y recursos
│   ├── data/          # Datos JSON estáticos
│   └── constants/     # Constantes y utilidades
├── public/            # Archivos públicos
├── dist/              # Build de producción
└── config files       # Configuraciones de build
```

## Adding photos to the gallery

The home carousel ("Ultimi eventi") is driven by `src/data/gallery.json`: the array order is the carousel order.

1. Run the command with one or more images or folders (jpg, jpeg, png, webp, avif, tiff):

   ```bash
   npm run photos:add -- ./new-photos
   ```

   Each photo gets the next free number and is written to `src/assets/images/LastRetreats/` as `LRxxfull.webp` (longest side 2560px, quality 82) and `LRxx400px.webp` (thumbnail, longest side 400px). Existing files are never overwritten.
2. Fill in the `alt` text (in Italian) of the new entries in `src/data/gallery.json`.
3. Reorder the entries in `src/data/gallery.json` if desired.

`npm run photos:optimize` re-encodes existing full-size images that are larger than 2560px or 1MB, keeping a file only when the result is smaller.

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Elementos táctiles optimizados
- **Performance**: Animaciones reducidas en dispositivos móviles

## 🎨 Sistema de Diseño

### Colores
- `claro`: #EDE8DA (Beige claro)
- `terracota`: #A66C5B (Terracota)
- `dorado`: #D4AF7F (Dorado)
- `verdeOliva`: #3D735C (Verde oliva)
- `verdeBosque`: #2E5E55 (Verde bosque)
- `oscuro`: #2C2C2C (Gris oscuro)

## 👥 Equipo

- **Alba Muzzarelli** - Instructora de Yoga
- **Diletta Muzzarelli** - Instructora de Yoga
- **Tiziano Sorbellini** - Instructor de Anubhūti
- **S.A.M.** - Desarrollo web

## 📞 Contacto

- **Website**: [umayogaproject.com](https://umayogaproject.com)
- **Instagram**: [@uma.retreats](https://www.instagram.com/uma.retreats/)
- **Email**: info@umayogaproject.com

---

**UMĀ Yoga Project** - Expand beyond yourself. 🧘‍♀️✨