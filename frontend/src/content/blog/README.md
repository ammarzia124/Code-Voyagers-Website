# Blog Content

This directory contains MDX blog posts for the Code Voyagers website.

## Adding a New Post

1. Create a new `.mdx` file with a URL-friendly slug as the filename (e.g., `how-to-build-ai-agents.mdx`)
2. Add frontmatter at the top of the file:

```yaml
---
title: "Your Post Title"
description: "A brief description (max 160 chars for SEO)"
date: "2026-11-18"
author: "Author Name"
tags: ["AI", "Automation"]
draft: false
cover: "/images/blog/your-cover.jpg"
---
```

3. Write your content using Markdown/MDX syntax
4. Set `draft: true` to hide the post from the public listing
5. Set `draft: false` when ready to publish

## Frontmatter Fields

- **title** (required): Post title shown in listings and at the top of the post
- **description** (required): Brief description for SEO and post previews
- **date** (required): Publication date in YYYY-MM-DD format
- **author** (required): Author name
- **tags** (required): Array of tags for categorization
- **draft** (required): `true` to hide from listings, `false` to publish
- **cover** (optional): Path to cover image (place images in `public/images/blog/`)

## Markdown Syntax

See `.mdx-example` for a complete reference of supported syntax including:
- Headings (H2-H4)
- Bold, italic, links
- Lists (ordered and unordered)
- Code blocks with syntax highlighting
- Blockquotes
- Images (auto-responsive)
- Tables
- Horizontal rules

## Images

Place blog images in `public/images/blog/`. Reference them in MDX as:

```markdown
![Alt text](/images/blog/your-image.jpg)
```

Images are automatically responsive and use Next.js Image optimization.

## Styling

All MDX content is automatically styled according to the Code Voyagers design system:
- Max width: 720px for readability
- Typography: Plus Jakarta Sans
- Code blocks: JetBrains Mono
- Colors: Design tokens from globals.css

No custom styling needed in individual posts.
