# SEO Helper Documentation

## Overview

The `buildMetadata` helper in `lib/seo.ts` generates complete Next.js Metadata objects with proper OpenGraph and Twitter card tags.

## Usage

```typescript
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Your Page Title',
  description: 'Your page description (120-160 chars recommended)',
  path: '/your-page-path',
  image: '/optional-og-image.png', // Optional, defaults to /og-image.png
})
```

## What It Generates

- **title**: Page title
- **description**: Meta description
- **canonical URL**: Full URL using `NEXT_PUBLIC_SITE_URL`
- **OpenGraph tags**: title, description, url, siteName, type, images
- **Twitter card**: summary_large_image with title, description, images

## Validation (Development Only)

In development mode, the helper logs warnings for:
- Titles longer than 60 characters
- Descriptions shorter than 120 or longer than 160 characters

These warnings help maintain good SEO practices but don't block the build.

## Applied To

✅ Homepage (/)
✅ About (/about)
✅ Pricing (/pricing)
✅ Contact (/contact)
✅ Services (/services)
✅ Services Detail (/services/[slug])
✅ Work (/work)
✅ Work Detail (/work/[slug])
✅ Privacy (/privacy)
✅ Terms (/terms)
✅ Blog (/blog)
✅ Blog Post (/blog/[slug])

## Environment Variable Required

Ensure `NEXT_PUBLIC_SITE_URL` is set in `.env` for proper canonical URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://codevoyagers.com
```
