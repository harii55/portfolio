# Hariny Patel - Portfolio

A minimal, clean personal portfolio showcasing backend development expertise with real-time systems and AI/LLM integration.

## 🚀 Features

- **Modern Tech Stack**: Built with React + Vite, Tailwind CSS
- **GitHub API Integration**: Real-time repository data with star counts
- **Dark Mode**: Persistent theme switching with localStorage
- **Fully Responsive**: Mobile-first design with hamburger menu
- **Smooth Animations**: Fade-in effects, hover transitions, smooth scrolling
- **Active Navigation**: Auto-highlight current section on scroll
- **Minimal Design**: Clean white background with rose accents

## 📦 Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- Lucide React Icons
- GitHub REST API

## 🎨 Design System

### Colors
**Light Mode:**
- Background: `#ffffff`
- Text: `#0a0a0a`
- Muted: `#6b7280`
- Accent: `#f08e8e` (rose)
- Accent Strong: `#e66868`

**Dark Mode:**
- Background: `#0b0b0c`
- Text: `#f5f5f5`
- Muted: `#9ca3af`
- Accent: `#f08e8e`

### Typography
- Font: Inter (400/600/700)
- Scale: sm, base, lg, xl, 2xl, 4xl, 6xl

## 🏗️ Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation with dark mode toggle
│   ├── Hero.jsx            # Full-screen hero with animated intro
│   ├── About.jsx           # Personal introduction
│   ├── Projects.jsx        # GitHub-powered project showcase
│   ├── ProjectCard.jsx     # Individual project card component
│   ├── Skills.jsx          # Technology skills grid
│   ├── SkillCard.jsx       # Skill category card
│   ├── Education.jsx       # Educational background
│   ├── Contact.jsx         # Contact information & social links
│   └── Footer.jsx          # Footer with back-to-top
├── services/
│   └── githubService.js    # GitHub API integration
├── data/
│   └── mockData.js         # Skills data and fallback projects
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
└── index.css               # Global styles & CSS variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Yarn package manager

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## 🔧 Configuration

### GitHub Integration
Update the GitHub username in `src/services/githubService.js`:
```javascript
const GITHUB_USERNAME = 'your-username';
```

### Personal Information
Update contact details in `src/components/Contact.jsx`:
- Email
- GitHub URL
- LinkedIn URL

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Features Detail

### GitHub API Integration
- Fetches real repository data (stars, language)
- Graceful fallback to static data on API failure
- Rate limit handling

### Dark Mode
- Toggle button in navbar
- Persists preference in localStorage
- Smooth color transitions

### Smooth Scroll
- Active section highlighting
- Smooth scroll to sections
- Back to top functionality

### Project Filtering
- Filter by technology tags
- Dynamic filter generation from projects
- Shows repository count

## 🚀 Deployment

This portfolio is ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Build
yarn build

# Deploy dist/ folder
```

## 📄 License

© 2024 Hariny Patel. All rights reserved.

## 🤝 Contact

- Email: harinypatel@gmail.com
- GitHub: [@harii55](https://github.com/harii55)
- LinkedIn: [Hariny Patel](https://www.linkedin.com/in/hariny-patel-b73b6734a/)
