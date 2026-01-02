This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Auth + MongoDB Setup

- Create a `.env.local` file and set `MONGO_URI` to your MongoDB connection string.
- Available endpoints:
	- `POST /api/register`: create a new user (`name`, `email`, `password`).
	- `POST /api/login`: login with `email` and `password`.
	- `GET /api/users`: list users (excludes passwords).
	- `GET /api/users/:id`: get a single user.
	- `PUT /api/users/:id`: update `name`, `email`, or `password`.
	- `DELETE /api/users/:id`: delete a user.
- Passwords are securely hashed with `bcrypt` before storage.
- The login endpoint verifies credentials and returns basic user info. Add JWT/cookies later if you need sessions.

### Quick Test

```bash
# Register
curl -sS -X POST http://localhost:3000/api/register \
	-H "Content-Type: application/json" \
	-d '{"name":"Test User","email":"test@example.com","password":"secret123"}'

# Login
curl -sS -X POST http://localhost:3000/api/login \
	-H "Content-Type: application/json" \
	-d '{"email":"test@example.com","password":"secret123"}'

# List users
curl -sS http://localhost:3000/api/users
```
