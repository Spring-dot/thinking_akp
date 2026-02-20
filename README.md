# Thinking AKP

A personal website showcasing projects, writing, visuals, academia, and thoughts.

## Features

- **Home** - Landing page with navigation to all sections
- **Projects** - GitHub repositories and system thinking explorations
- **Writing** - Blogs organized by category (Finance, Books, Art, AI)
- **Visuals** - Instagram and Pinterest moodboards
- **Academia** - Learning, research, and notes
- **Now** - Current thoughts and activities
- **About** - Personal introduction

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- Dark mode support

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── about/          # About page
│   ├── academia/       # Academia page
│   ├── now/            # Now page
│   ├── projects/       # Projects page
│   ├── visuals/        # Visuals page
│   ├── writing/        # Writing page
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   └── Navigation.tsx  # Navigation component
└── ...
```

## Customization

Edit the content in each page file to personalize your website. Update the navigation items in `components/Navigation.tsx` if needed.
