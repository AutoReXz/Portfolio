# Galang Rakha Ahnanta — AI Engineering Portfolio

Galang Rakha Ahnanta’s portfolio covers LLM applications, retrieval-grounded assistants, machine learning, and Python development. Astro reads published content from Supabase at build time and generates a static site. Bundled content is used if Supabase is unconfigured, unavailable, or returns invalid data.

[View the live portfolio](https://galangrakha.vercel.app/) · [Explore the SpareParts AI source](https://github.com/AutoReXz/Demo-RAG)

## Local development

Use Node.js 24.x for local development and Vercel.

```sh
npm ci
npm run dev
```

To build with Supabase, copy `.env.example` to `.env` and set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` using the project's public URL and publishable key. Leave these unset to preview bundled content. `.env` is ignored by Git.

## SpareParts AI and bundled project cards

The [SpareParts AI case study](src/pages/projects/spareparts-ai.astro) is served at `/projects/spareparts-ai`. It documents an independent Indonesian-language support prototype, with lexical retrieval, optional model routing, offline workflows, and fixture-based evaluation.

`src/data/site.ts` defines the SpareParts AI and Bike Rental cards. The content loader uses the bundled versions in both content modes and skips Supabase rows with the same slugs. SpareParts AI appears first and Bike Rental appears last. Supabase-managed projects retain their published ordering between the two bundled cards. The dynamic route skips projects with dedicated case studies.

The [five demo captures](public/assets/projects/spareparts-ai/) come from [Demo-RAG’s `docs/assets` at `b6fbcfb`](https://github.com/AutoReXz/Demo-RAG/tree/b6fbcfb/docs/assets). The chat overview is also used as the card cover. The full captures are served locally, with links to their original dimensions from the case study.

## Supabase setup for a new database

For an empty database, run the schema and seed in the Supabase SQL Editor.

1. Run [`supabase/migrations/20261125000000_create_portfolio_content.sql`](supabase/migrations/20261125000000_create_portfolio_content.sql).
2. Run [`supabase/seed.sql`](supabase/seed.sql).
3. Confirm the seeded rows and published flags in the Table Editor.

Project images and certificate PDFs remain local static assets. Their relative paths are stored in Supabase, so the assets must be included in the deployment. The private `reference/` directory is excluded from Git.

## Apply the branding update to the existing Supabase database

1. Open the existing **Portofolio** project in the Supabase Dashboard and select **SQL Editor**.
2. Run only [`supabase/updates/ai-engineering-portfolio.sql`](supabase/updates/ai-engineering-portfolio.sql). It updates the primary profile title and description, the TA-Guide AI and HOPTIMA card copy, the existing training and education descriptions, and the tracked skill groups. It preserves unrelated rows and existing access policies. The script can be rerun.
3. Rebuild the site in the intended Vercel environment. Production should use the approved revision after it is merged.

The repository deployment includes the new case study, screenshots, featured card order, revised homepage and About copy, and existing case-study edits. It also includes the new profile and skills when building with bundled data. A build using the existing Supabase rows will keep their profile title and SEO description, project card copy, skills, and background descriptions until the SQL update is applied and the site is rebuilt. SpareParts AI requires no production database insert. The full seed is for new databases.

For later content edits, use the Supabase Dashboard and rebuild. Only published rows are read. Set a Supabase-managed row to unpublished to hide it. Use the linked technology and image tables for new Supabase-managed projects.

## Vercel deployment

1. Use the **Astro** framework preset with the repository root (`.`), Node.js **24.x**, `npm ci` as the install command, `npm run build` as the build command, and `dist` as the output directory.
2. In **Project Settings → Environment Variables**, configure `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` for the intended environment. The existing schema grants anonymous read access to published rows only. Use the publishable key for this build.
3. Review a feature branch preview before merging. When the production revision is approved, deploy it or choose **Redeploy** on the latest approved production deployment to pick up database edits.

The Supabase data is embedded in the static pages during the build. There is no per-request database connection or automatic rebuild webhook.

## Validation

```sh
npm run check
npm run build
npm run preview
```

Review the homepage, `/projects`, and `/projects/spareparts-ai` at desktop and mobile widths. To check each content mode locally, build once with the Supabase environment variables set and once with them unset. Confirm the content source in the build log and verify that SpareParts AI is first and appears exactly once on both listing pages.
