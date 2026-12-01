<<<<<<< HEAD
# Power Platform Consultant Portfolio

A responsive, one-page consulting portfolio built with Next.js, TypeScript, and Tailwind CSS. It presents end-to-end Power Platform delivery, selected business systems, services, process, technology stack, and a slide-over contact form.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact form

Copy `.env.example` to `.env.local` and configure:

```text
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_UPWORK_URL=
NEXT_PUBLIC_FACEBOOK_URL=
NEXT_PUBLIC_INSTAGRAM_URL=
```

`CONTACT_FROM_EMAIL` must use a sender domain verified by Resend. Turnstile is optional during local development; when `TURNSTILE_SECRET_KEY` is configured, server-side verification is enforced.

The four `NEXT_PUBLIC_*_URL` values power the glowing social-profile icons in the hero, contact pane, and footer. Until a personal profile URL is configured, each icon opens the corresponding platform homepage.

## Production

Push the project to GitHub, import it into Vercel, and configure the same environment variables in the Vercel project settings.

## Before publishing

- Replace the `JM` monogram and consultant label with the final public name.
- Confirm the descriptions for Customer Service and Sales & Marketing projects.
- Replace demonstration dashboard visuals with sanitized project screenshots when available.
- Add a verified custom domain and contact email.
- Add measurable outcomes only when supported by evidence.
=======
# UpdatedWebPortfolio
>>>>>>> 3c24babd93e270fe0ac47201961928389cb3adb4
