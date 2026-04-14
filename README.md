# Avinash Satalkar - Premium Portfolio Website

A stunning, job-winning personal portfolio website for **Avinash Vijay Satalkar** — a Full Stack Developer & Data Science professional based in Pune, Maharashtra.

## 🎨 Design Features

- **Dark-first Theme**: Deep navy/black background with electric blue (#3B82F6) and cyan (#06B6D4) accents
- **Glassmorphism Cards**: Modern semi-transparent cards with backdrop blur effects
- **Smooth Animations**: Framer Motion powered scroll-triggered reveals and micro-interactions
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop devices
- **Performance Optimized**: Lazy-loaded images, optimized fonts, and smooth scrolling

## 🚀 Tech Stack

**Frontend:**
- Next.js 16 with App Router
- React 19 for component management
- Framer Motion for advanced animations
- Tailwind CSS for styling
- TypeScript for type safety
- Lucide React for icons

**Design System:**
- Custom CSS design tokens for consistent theming
- Semantic color palette (primary, secondary, accent, etc.)
- Glassmorphism utilities (`.glass` class)
- Glow effects (`.glow-blue`, `.glow-cyan` classes)

## 📋 Sections

### 1. **Navbar**
- Fixed, blur-backdrop navigation
- Smooth scroll to sections
- Mobile hamburger menu with animations
- Logo: "AVS" monogram with gradient

### 2. **Hero Section**
- Animated greeting and name with gradient text
- Typing animation cycling through multiple roles
- Dynamic profile photo with orbiting tech badges
- Animated social links and CTA buttons
- Background gradient mesh animation

### 3. **About Section**
- Professional bio highlighting education (8.26 CGPA from SPPU)
- Animated counter statistics:
  - 4+ Projects Built
  - 1+ Year of Coding Experience
  - 8.26 CGPA
  - 2 Certifications

### 4. **Skills Section**
- Skills organized by categories (Languages, Frameworks, Libraries, Databases, DevOps, Tools)
- Animated skill badges with hover effects
- Top 5 core proficiencies with animated progress bars
- Glassmorphism card design

### 5. **Experience Section**
- Timeline layout with company logo
- SIGMAVALUE internship details (Dec 2025 – Present)
- Detailed responsibilities and achievements
- Tech stack tags
- Animated timeline connector

### 6. **Projects Section**
- 4 featured projects in responsive grid
- Project cards with hover animations
- Images, descriptions, and tech stacks
- GitHub repository links
- Project highlights:
  - **SAMSTRACK**: Attendance Management System
  - **INVENTORIA**: Product Inventory Dashboard
  - **HEALTHCARE MANAGEMENT API**: Scalable Healthcare Backend
  - **NETFLIX DATA ANALYSIS**: Power BI Dashboard

### 7. **Education & Certifications**
- Education timeline with CGPA/scores
- Certification cards with flip animation
- Professional achievements highlighted
- BE IT from SPPU, HSC, and SSC education

### 8. **Contact Section**
- Contact form with glassmorphism design
- Direct email and location information
- Social media links (LinkedIn, GitHub)
- Form submission feedback

### 9. **Footer**
- Social links and quick navigation
- Copyright information
- Gradient divider

## 🎯 Key Features

✨ **Animations & Interactions:**
- Scroll-triggered fade-in animations
- Hover lift effects on cards
- Typing animation for role cycling
- Animated counters for statistics
- Parallax effects on profile image
- Tech badge rotation around profile

🎨 **Visual Design:**
- Premium SaaS landing page aesthetic
- Generous whitespace and clean layout
- Gradient text and glowing effects
- Consistent design token system
- Professional color palette

📱 **Responsive Design:**
- Mobile-first approach
- Tablet-optimized layouts
- Desktop enhancements
- Smooth scaling for all screen sizes

♿ **Accessibility:**
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Proper heading hierarchy
- Alt text for all images

## 🛠️ Installation & Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd portfolio
```

2. **Install dependencies:**
```bash
pnpm install
```

3. **Run the development server:**
```bash
pnpm dev
```

4. **Open in browser:**
Navigate to `http://localhost:3000`

## 📦 Build & Deploy

**Build for production:**
```bash
pnpm build
pnpm start
```

**Deploy to Vercel:**
```bash
vercel deploy
```

## 🎨 Customization

### Update Personal Information
Edit the following files to customize the content:

- **`components/sections/hero.tsx`** - Name, bio, roles, social links
- **`components/sections/about.tsx`** - Education details, bio, statistics
- **`components/sections/skills.tsx`** - Skill categories and proficiencies
- **`components/sections/experience.tsx`** - Work experience details
- **`components/sections/projects.tsx`** - Project list and descriptions
- **`components/sections/education.tsx`** - Education and certifications
- **`components/sections/contact.tsx`** - Contact information

### Modify Colors & Theme
Edit `app/globals.css` to change the color scheme:

```css
:root {
  --primary: #3b82f6;        /* Primary blue */
  --secondary: #06b6d4;      /* Cyan accent */
  --background: #0f172a;     /* Dark background */
  --foreground: #f1f5f9;     /* Light text */
}
```

### Update Images
Replace the following image files in `public/`:
- `profile.jpg` - Profile photo
- `project1.jpg`, `project2.jpg`, `project3.jpg` - Project screenshots
- `sigmavalue-logo.jpg` - Company logo

## 📊 Performance

- **Lighthouse Score**: Optimized for 90+ scores
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Font Optimization**: Preloaded Inter and Syne fonts
- **CSS Efficiency**: Tailwind CSS with purging

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 SEO Optimization

- Meta tags configured for Avinash Satalkar Full Stack Developer
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast page load times
- Mobile-friendly design

## 📄 License

This portfolio website is personal and custom-built for Avinash Satalkar.

## 🤝 Contact

- **Email**: avinash.satalkar2406@gmail.com
- **LinkedIn**: linkedin.com/in/avinash-satalkar
- **GitHub**: github.com/Aviii-24
- **Location**: Pune, Maharashtra, India

---

**Built with ❤️ using Next.js, React, Framer Motion, and Tailwind CSS**
