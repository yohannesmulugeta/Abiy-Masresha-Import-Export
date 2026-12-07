# Gish Mar Business — corporate redesign preview

Astro static multipage website, GitHub Pages only. Run npm install and npm run dev locally. Run npm run build then node scripts/check-build.mjs to validate generated pages and internal links.

Deployment: enable Settings > Pages > Source: GitHub Actions, then run the workflow. No other hosting or backend. The previous prototype remains in Git history.

Content: twenty agricultural entries, five machinery categories, five divisions, company/history/leadership, public milestones, news, resources and email-based RFQ. Public research is paraphrased; uncertain facts, specifications, certifications and attendance are marked for confirmation. Images combine licensed commodity photographs and locally hosted AI-generated illustrations; they do not document company premises, staff or projects. The original user-supplied logo is used. The preview uses noindex and robots disallow intentionally; remove these only after client approval. Replace stock photos with licensed company media, verify contacts, official facts, award and brand before production. No fake inventory, live vacancy or form storage. No custom domain or DNS changes. Design references: Alliance Star Business Group and Louis Dreyfus Company (information architecture and editorial hierarchy only).

## V3 brand redesign
Original user-supplied Abiy logo optimized for header/footer, red and charcoal theme, manual homepage slider, category and product photography, separate industrial page styling and compact navigation. Selected Wikimedia Commons photos are illustrative, with authors and licenses on the photo credits page. The build downloads and optimizes selected licensed images where possible; if an image download fails, the original licensed image URL is used. Unverified product photos are explicitly marked pending. Preview remains noindex; no custom domain or backend.

## Storytelling images
Fourteen generated illustrations are hosted locally under public/images/generated, with 480px, 960px and up-to-1600px WebP variants. Their descriptions, dimensions and responsive variants are recorded in src/generated-media.json. Photo.astro provides responsive sources, intrinsic dimensions, meaningful alt text and an AI illustration caption. People and process scenes appear on the homepage, relevant business and resource pages, with grouped commodity images on category pages. Individual product photos retain their specific licensed sources; category illustrations are not used to imply grades or product variants.
