# KULTECH Portfolio

A fully responsive, multi-page portfolio website for the KULTECH digital agency brand, built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** + **Vite**: Fast dev server and build tooling
- **Tailwind CSS**: Utility-first CSS with custom brand tokens
- **React Router DOM**: Client-side routing
- **Framer Motion**: Scroll and hover animations
- **Lucide React**: Icon library
- **React Hook Form**: Form validation
- **React Hot Toast**: Toast notifications

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── components/      # Reusable UI components
│   ├── Logo.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   ├── SectionHeading.jsx
│   ├── ProjectCard.jsx
│   ├── TestimonialCard.jsx
│   ├── StatCounter.jsx
│   ├── FAQAccordion.jsx
│   └── ContactForm.jsx
├── pages/           # Page-level components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Portfolio.jsx
│   ├── ProjectDetail.jsx
│   └── Contact.jsx
├── data/            # Mock data
│   ├── projects.js
│   ├── testimonials.js
│   ├── team.js
│   └── faqs.js
├── App.jsx          # Router and layout
├── main.jsx         # Entry point
└── index.css        # Tailwind + global styles
```

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-blue` | `#0A4D68` | Primary: backgrounds, text, CTAs |
| `brand-aqua` | `#5FBDB0` | Accent: buttons, highlights, links |
| `brand-bg` | `#F8FAFB` | Page background |

## Pages

- **Home**: Hero, features, about preview, services, skills, portfolio preview, testimonials, CTA
- **About**: Brand story, core values, stats, team, client logos, testimonials
- **Portfolio**: Filterable project grid with category buttons
- **Project Detail**: Full project showcase with stats, features, gallery, testimonial
- **Contact**: Contact form (with validation), contact details, WhatsApp links, FAQ accordion, social links

## Contact Details

Contact information lives in a single file, `src/data/contact.js`, so it can be updated in one place:

- **Email**: korangvincent123@gmail.com
- **Phone / WhatsApp**: 0249363980 (wa.me/233249363980) and 0593306215 (wa.me/233593306215)

### Contact Form

The contact form posts to FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/korangvincent123@gmail.com`), which forwards each message to the inbox and sets Reply-To to the visitor's email address.

Before the first message can be delivered, the inbox owner must click the one-time activation link that FormSubmit emails to korangvincent123@gmail.com. Until that link is clicked, the form shows a fallback message with the direct email address and WhatsApp link.

## Deployment on Render

The repository includes a `render.yaml` Blueprint for a Render static site:

- **Build command**: `npm ci && npm run build`
- **Publish directory**: `./dist`
- **SPA rewrite**: `/*` to `/index.html` so React Router routes work on refresh and direct links

To deploy, open the Render Dashboard, choose **New +** then **Blueprint**, connect this repository, and approve the plan. Render builds and publishes the site automatically on every push to `main`.
