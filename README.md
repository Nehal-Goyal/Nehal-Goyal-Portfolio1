# Nehal Goyal — Personal Portfolio

A clean, dark-minimal personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 1. Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build locally:

```bash
npm run build
npm start
```

---

## 2. Edit Your Content (`src/data.ts`)

All text, links, skills, experience entries, projects, certifications, and photo metadata live in **`src/data.ts`**.

Search for `TODO` in `src/data.ts` to fill in:
- Your email address (`socialLinks.email`)
- Your GitHub URL (`socialLinks.github`)
- Your LinkedIn URL (`socialLinks.linkedin`)
- Your deployed site URL (`siteConfig.url`)
- Your verified credential links under `certificationsData.items`

---

## 3. Add Your Resume (`/public/resume.pdf`)

1. Export your resume as a PDF named `resume.pdf`.
2. Place it inside the `public/` folder (`public/resume.pdf`).
3. The **Download resume** button in the Hero section automatically links to `/resume.pdf`.

---

## 4. Add Your Own Photos (`/public/photos/`)

1. Place your `.jpg`, `.png`, or `.webp` images inside `public/photos/` (for example: `public/photos/photo-1.jpg`).
2. Update the `src`, `alt`, and `caption` fields in `photographyData.photos` inside `src/data.ts` to match your filenames.
3. Images are rendered with `next/image` for automatic optimization and responsive sizing.

---

## 5. Deploy to Vercel

1. Push this repository to **GitHub**.
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository. Vercel automatically detects Next.js.
4. Click **Deploy**. Your site will be live in about a minute.

---

## 6. Connect a Custom Domain

1. In your Vercel project dashboard, open **Settings → Domains**.
2. Enter your custom domain (e.g., `nehalgoyal.dev`) and click **Add**.
3. Follow the DNS instructions shown by Vercel (typically adding an `A` record pointing to `76.76.21.21` and a `CNAME` record for `www` pointing to `cname.vercel-dns.com` at your domain registrar).
4. Update `siteConfig.url` in `src/data.ts` to your custom domain so `sitemap.xml`, `robots.txt`, and Open Graph tags use it.
