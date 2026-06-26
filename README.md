# Dealbreaker Website

A tiny marketing/compliance site for:

```text
https://dealbreaker.divelive.co.uk
```

Pages included:

```text
/
/privacy
/terms
/support
```

## What to edit first

The support email is currently:

```text
support@divelive.co.uk
```

It appears in:

```text
app/page.tsx
app/privacy/page.tsx
app/terms/page.tsx
app/support/page.tsx
```

Search for `support@divelive.co.uk` and replace it with your preferred email address if needed.

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Build locally

```bash
npm run build
```

## Deploy using GitHub / Vercel

1. Create a new GitHub repo called:

```text
dealbreaker-website
```

2. Copy these files into that repo.

3. Run:

```bash
git add .
git commit -m "Initial Dealbreaker website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

4. In Vercel, click:

```text
Add New Project
```

5. Import the GitHub repo.

6. Use the default Next.js settings.

7. After deploy, add the custom domain:

```text
dealbreaker.divelive.co.uk
```

8. Vercel will tell you what DNS record to add. Usually it is:

```text
Type: CNAME
Name: dealbreaker
Value: cname.vercel-dns.com
```

Add that where your `divelive.co.uk` DNS is managed.

## Deploy using Netlify

1. Create a new Netlify site from GitHub.
2. Select the `dealbreaker-website` repo.
3. Build command:

```bash
npm run build
```

4. Publish directory:

```text
.next
```

5. Add custom domain:

```text
dealbreaker.divelive.co.uk
```

6. Netlify will tell you the DNS target to add as a CNAME.

## DNS notes

You already have:

```text
plattladiescricket.divelive.co.uk
```

To create:

```text
dealbreaker.divelive.co.uk
```

add a new DNS record:

```text
Type: CNAME
Host / Name: dealbreaker
Target / Value: your hosting provider target
```

The exact target depends on your host:

- Vercel: usually `cname.vercel-dns.com`
- Netlify: usually a Netlify subdomain such as `your-site.netlify.app`
- Other hosts: use the target shown in their custom domain screen

## App links to update

Once the site is live, update Dealbreaker app URLs to:

```text
https://dealbreaker.divelive.co.uk/privacy
https://dealbreaker.divelive.co.uk/terms
https://dealbreaker.divelive.co.uk/support
```

In the app, update:

```tsx
const PRIVACY_POLICY_URL = 'https://dealbreaker.divelive.co.uk/privacy';
const TERMS_OF_USE_URL = 'https://dealbreaker.divelive.co.uk/terms';
```

## Resend

You do not need Resend for this basic static website.

If you later want a contact form, create a Resend API route or serverless function. For launch, a support email link is simpler and safer.
