This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Use Node.js 22.22.1 or newer. Install dependencies and start the development server.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Routes and features

Next.js route files live under `src/app`. The `(public)` route group contains the home route at `/`. Keep route files focused on routing, metadata, and composing feature entry points. Feature views and Persian translations live together under `src/features/<feature>`.

- Import features from their public `index.ts` through `@/features/<feature>`.
- Keep feature internals within their own feature. Put reusable UI in `src/components` and general-purpose utilities in `src/lib`.
- Register feature translation catalogs in `src/i18n/messages.ts` and list their JSON files in `next.config.ts` to generate message argument types.

ESLint checks these import boundaries for both aliases and relative paths.

## Checks and commits

- Run `npm run lint` for Next.js, TypeScript, and architecture checks.
- Run `npm run typecheck` to generate route types and check TypeScript.
- Run `npm run format:check` to check formatting or `npm run format` to apply Prettier and Tailwind class sorting.

`npm ci` installs the Husky hooks through the `prepare` script. Pre-commit checks staged code with ESLint and formats staged files with Prettier. The commit-message hook enforces Conventional Commits, such as `feat(home): add a welcome message`.

The app self-hosts the IRANSansX variable webfont through `next/font/local`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
