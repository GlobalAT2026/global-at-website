# GLOBAL A&T Website

Premium responsive website built with Next.js, React and Tailwind CSS.

## Official contact information

- Careers email: hr@globalatgroup.com
- Business and general information: info@globalatgroup.com
- Candidates phone: (267) 283-1869
- Candidates WhatsApp: (267) 277-0102
- WhatsApp direct link: https://wa.me/12672770102

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production check

```bash
npm run build
npm start
```

## Publish on Vercel

1. Create a GitHub repository.
2. Upload the contents of this folder, not the ZIP itself.
3. In Vercel, choose Add New > Project.
4. Connect GitHub and import the repository.
5. Keep the detected Next.js settings and click Deploy.
6. After publication, add the official domain under Settings > Domains.

## Main editable information

Company contact information and repeated text are stored in:

`lib/site-data.ts`

## Important before final launch

- Confirm the final domain.
- Connect the contact form to a form service or email API if submissions must be stored automatically.
- Add Privacy Policy and Terms pages.
- Replace stock transportation imagery with approved company photography when available.
- Complete a trademark review of the logo before formal registration and large-scale production.

## Urgent launch version

The home hero includes a lightweight looping background video at:

`public/hero-global-at.mp4`

If the video cannot load, the website automatically displays `public/hero-transportation.jpg` as a fallback. To replace the video later, keep the same filename or update the source in `app/page.tsx`.

Official candidate contacts configured:

- Candidate calls: (267) 283-1869
- Candidate WhatsApp: (267) 277-0102
- Careers: hr@globalatgroup.com
- General/business: info@globalatgroup.com
