# Umar Alli — Product Design Portfolio

A fresh Next.js portfolio starter built from the project details discussed in ChatGPT.

## 1. Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## 2. Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To create a production build:

```bash
npm run build
npm start
```

## 3. Add your existing assets

Copy the original image, video, and CV files into `public/assets/`. Keep the filenames exactly as provided, including spaces and capitalization.

The code expects these files:

### CV
- `Umar_Alli_CV.pdf` (currently configured as the primary CV link)
- `Umar Alli CV.pdf` (alternate duplicate; change the link in `app/page.tsx` if this is the approved version)

### Dala Care
- `Dala Care app home screen.mp4`
- `Dala Care Splash Screen.png`
- `Dala Care website screenshot (2).png`
- `dala-care app sign in screen.mp4`
- `dala-care app screen.mp4`

### Dala Trading AI
- `Dala trading splash screen.mp4`
- `Dala Trading sign in screen.mp4`
- `Dala Trading app screen.mp4`
- `Dala Trading app screen (2).mp4`
- `Dala Trading Image.png`

### Khayest
- `Khayest.png`

### Klyx
- `Klyx Sign In screen.mp4`
- `klyx screen.mp4`
- `klyx screen (2).mp4`
- `klyx splash screen.mp4`

### Selected Design Work
- `ridexpert-1.png`
- `ridexpert-2.png`
- `ridexpert-3.png`
- `gamegreen-1.png`
- `gamegreen-2.png`
- `gamegreen-3.png`
- `gym.png`
- `payment.png`
- `beauty.png`

### Testimonial portraits
- `bawo-williams.jpg`
- `kabod-victor.jpg`

`abdulhaqq.jpg` is intentionally not referenced, because that testimonial was excluded.

## 4. Contact form

The contact form uses the supplied Formspree endpoint:
`https://formspree.io/f/xrpkaqkv`

Confirm the Formspree account's notification/verification settings before publishing. The form only displays success after receiving a successful response.

## 5. Important content checks before publishing

- Confirm which CV PDF is the latest approved version.
- Replace the three testimonial placeholder quotes with exact approved testimonial wording. Do not publish placeholder text as real endorsements.
- Add Wisdom Ogundipe's portrait only if you have an approved image; the initials placeholder is intentional.
- Confirm the social profile URLs in `components/Footer.tsx` and `app/contact/page.tsx`. Generic Behance and Contra profile links are placeholders until the exact profile URLs are supplied.
- Confirm the exact training dates for Tecton Academy if you want dates displayed. They are intentionally omitted.
- Replace the default metadataBase URL in `app/layout.tsx` with your final domain when known.

## 6. Deploy

Push the project to GitHub, import the repository into Vercel, and deploy. Vercel detects Next.js automatically.

The `public/assets` folder must contain the actual media files before the site is deployed. Filenames in source code do not contain the actual images or videos.
