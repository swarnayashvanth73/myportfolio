# Swarna Yashvanth — Personal Developer Portfolio

A modern, dark-themed personal developer portfolio built for **Swarna Yashvanth** (B.Tech, 2nd Year, Computer Science and Engineering at **REVA University**), showcasing academic background, technical skills, projects, certifications, achievements, and resume.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, JavaScript
- **Styling:** Tailwind CSS v4 (deep black/navy theme with electric blue & cyan accents, glassmorphism cards)
- **Animations:** Framer Motion
- **Icons:** Lucide React

---

## Sections Included

1. **Home** — Hero section with developer identity, tech tags, action buttons, and glassmorphic profile card
2. **About Me** — Overview and CSE focus highlight cards
3. **Education** — Academic timeline highlighting B.Tech CSE (2nd Year) at REVA University
4. **Technical Skills** — Categorized skills for C, Python, HTML5, CSS3, Data Structures, and tooling
5. **Projects** — Filterable showcase (`All`, `JavaScript`, `Python`, `C`, `HTML & CSS`) featuring **VoxRead** and additional builds with interactive detail modals
6. **Certifications** — Credential cards with inspect modals
7. **Achievements** — Coding practice, sprint participation, and project milestones
8. **Resume** — Inline summary, full printable resume preview modal, and `.txt` export
9. **Contact Me** — Direct links and interactive contact form

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js      # Centralized profile, skills, projects & credentials data
    ├── hooks/
    │   ├── useActiveSection.js
    │   └── useScrollPosition.js
    ├── pages/
    │   └── PortfolioPage.jsx
    └── components/
        ├── common/               # Modal, SectionHeader
        ├── layout/               # Navbar, Footer
        └── sections/             # Hero, About, Education, Skills, Projects,
                                  # Certifications, Achievements, Resume, Contact
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Setup

```bash
git clone https://github.com/swarnayashvanth73/myportfolio.git
cd myportfolio
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Customization

Edit [src/data/portfolioData.js](src/data/portfolioData.js) to update personal details, avatar image (`avatarUrl`), social URLs, coursework, projects, certifications, or achievements.
