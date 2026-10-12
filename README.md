This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Secrets

Secrets live in 1Password (personal account `panic-savic.1password.com`), vault `iljapanic-com-01-dev` for local development. Nothing secret is committed. Every git-ignored env file has a committed `.template` next to it that holds `op://` references, and one command writes them all:

```bash
bun run env:pull   # op inject into every env file (one 1Password prompt)
```

Re-run `env:pull` after a vault change. To add a variable, add a field to the matching item in the vault, then add its `op://iljapanic-com-01-dev/<Item>/<FIELD>` line to the template. Items: `Postgres`, `BetterAuth`, `App`, `Resend`, `Buttondown`, `Readwise`, `R2`. The file written is `.env.local`, which Next.js and Bun load on their own.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Content management

This site uses [Content Collections](https://www.content-collections.dev) to consume content from local MDX and JSON files.

Please note that each content type inside content needs to have a unique file name because `slug` is generated from it.
