# Abolfazl — Digital Workspace

    npm install
    npm run dev        # http://localhost:3000
    npm run typecheck && npm run build

## Contact form
Copy `.env.example` to `.env.local`. Create a Resend API key (`RESEND_API_KEY`), verify a sending domain
(`CONTACT_FROM`) and set your inbox (`CONTACT_TO`). Without these the form shows an error; nothing is faked.
The endpoint has no rate limiting: add it before going public.

## Edit content
Everything is in `src/data/`. Replace all `[bracketed]` placeholders, `you@example.com` and `your_id`.
