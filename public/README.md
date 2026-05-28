# /public

Static assets served at the site root.

- Drop `portrait.jpg` here (e.g. 800×1000 or larger) when you're ready to replace the placeholder in the About section. Then in `src/components/about-section.tsx`, swap the placeholder `<div>` for `<Image src="/portrait.jpg" alt="Kashir Waseem" width={520} height={650} priority />` and `import Image from "next/image"`.
- `favicon.ico` and `apple-touch-icon.png` go here too. Generate at https://realfavicongenerator.net.
