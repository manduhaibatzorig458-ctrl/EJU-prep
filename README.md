This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Onboarding answer storage

Onboarding answers are saved for the signed-in Clerk user in Supabase.

1. Run `supabase/migrations/20261125130000_create_onboarding_responses.sql` in the Supabase SQL Editor.
2. Add these server-only values to `.env.local`:

   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SECRET_KEY=your-secret-key
   ```

3. Restart the Next.js development server.

Keep `SUPABASE_SECRET_KEY` private and do not prefix it with `NEXT_PUBLIC_`. The API checks the signed-in Clerk user and uses that user ID as the row key; browser clients do not get direct table access.

## Mock exam material storage

Mock exam metadata, session papers, question numbers, PDF page references, answer keys, and transcribed options are modeled with Drizzle in `src/db/schema.js`.

1. Add `DATABASE_URL` to `.env.local` using the Supabase PostgreSQL connection string from the project’s **Connect** panel. Use the pooler URL for server-side app connections.
2. Run `supabase/migrations/20261130100000_create_mock_exam_material_tables.sql` in the Supabase SQL Editor.
3. Run `supabase/seed/mock-exam-past-papers.sql` to catalog the English Mathematics and Science PDFs listed by JASSO for 2011–2021.
4. Run `supabase/seed/mock-exam-japan-and-world.sql` to catalog the English Japan and the World PDFs JASSO lists for 2011–2018.
5. Run `supabase/seed/mock-exam-science-2011.sql` to add the transcribed answer key for the 2011 first-session science paper.

The catalog stores JASSO's official PDF URL, source page and English language code. With JASSO permission, prepared question-page JPEGs are stored in public Storage buckets: Physics under `physics-question-pages/physics/{year}/{session}/question-{number}.jpg`, Chemistry under `chemistry-question-pages/chemistry/{year}/{session}/page-{pdfPageNumber:03}.jpg`, Biology under `biology-question-pages/biology/{year}/{session}/page-{pdfPageNumber:03}.jpg`, Mathematics Course 1 and Course 2 under `mathematics-course-one-question-pages/{mathematics-course-one|mathematics-course-two}/{year}/{session}/a4-no-marks/page-{pdfPageNumber:03}.jpg`, and Japan and the World under `general-subject-question-pages/general-subject/{year}/{session}/page-{pdfPageNumber:03}.jpg`. The Mathematics and Japan and the World assets each have a `question-layouts.json` with page groups and answer labels. Anyone with an asset URL can view objects in a public bucket. Keep `SUPABASE_SECRET_KEY` and `DATABASE_URL` server-only. The migration grants material-table access to `service_role`, not browser roles.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
