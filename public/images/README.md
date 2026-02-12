# Images Directory

## Required images for production:

### OG Images (Open Graph for social media)
- `og-image-ru.png` - 1200x630px - Russian version
- `og-image-en.png` - 1200x630px - English version

Should include:
- FixNote logo
- Tagline in respective language
- Visual representation of the app
- Gradient background matching brand colors (#007AFF, #5865F2)

### Icons
- `logo.svg` - Main logo (used in header/footer)
- `logo-icon.svg` - Square icon variant

### Favicon
Already in `/public/`:
- `favicon.ico` - 32x32, 16x16
- `apple-touch-icon.png` - 180x180

### Hero Section
- `hero-mockup-light.png` - Phone mockup for light theme
- `hero-mockup-dark.png` - Phone mockup for dark theme

Optional: Screenshots of the Mini App showing key features.

### Feature Icons
Current icons use lucide-react. If you want custom illustrations:
- `features/voice.svg`
- `features/summary.svg`
- `features/search.svg`
- `features/sync.svg`
- `features/share.svg`
- `features/chat.svg`

### Blog
Blog post images go in:
- `blog/[post-slug].png` - Featured image for each post (referenced in MDX frontmatter)

## Image optimization tips

- Use WebP format for photos
- Use SVG for icons and logos
- Compress images before upload (tinypng.com, squoosh.app)
- Next.js will auto-optimize via next/image component
