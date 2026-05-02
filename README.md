# Computer Science Portfolio

A clean, responsive portfolio website for showcasing your computer science projects. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Home Page**: Displays project cards in a responsive grid layout
- **Individual Project Pages**: Detailed pages for each project with design process description
- **Add/Edit Projects**: Modal interface to add or edit projects
- **Local Storage**: Projects are saved in browser's local storage (persists across sessions)
- **Responsive Design**: Mobile-friendly with desktop-first approach
- **Customizable**: Easy to modify colors, typography, and layout

## Project Structure

```
Portfolio/
├── index.html              # Home page with project cards
├── projects/
│   └── project.html        # Individual project page template
├── assets/
│   ├── styles.css          # All styling
│   └── script.js           # JavaScript functionality
└── README.md              # This file
```

## How to Use

### 1. Open the Portfolio
Simply open `index.html` in a web browser. The site comes with 3 sample projects pre-loaded.

### 2. Add a New Project
- Click the **"+ Add New Project"** button
- Fill in the project details:
  - **Project Name**: Title of your project
  - **Date**: When the project was completed
  - **Short Description**: Brief overview (appears on card)
  - **Overview**: Detailed project overview
  - **Design Process**: Your design and development approach
  - **Features**: Key features (comma-separated)
  - **Technologies**: Tech stack used (comma-separated)
  - **Project Link**: URL to the live project or repository
  - **Lessons Learned**: Key takeaways

### 3. View Project Details
- Click on any project card to view the full project page
- The project page displays all details including design process and lessons learned

### 4. Edit Projects
- Open the browser console and run: `showProjectModal('projectId')`
- Or modify the project data directly in localStorage

## Customization

### Change Colors
Edit the CSS variables at the top of `assets/styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --secondary-color: #1e40af;    /* Darker variant */
    --accent-color: #0ea5e9;       /* Accent color */
    --text-color: #1f2937;         /* Primary text */
    --text-light: #6b7280;         /* Secondary text */
    --bg-color: #f9fafb;           /* Background */
}
```

### Change Typography
Modify the `font-family` in the `body` selector in `assets/styles.css`

### Change Logo
Edit the logo text in `index.html`:
```html
<h1 class="logo">My Portfolio</h1>
```

### Modify Header Menu
Add or remove nav links in the `<nav>` element of `index.html` and `projects/project.html`

## Data Storage

Projects are stored in the browser's **localStorage**. The data persists between browser sessions but is:
- Device-specific (different devices have separate data)
- Browser-specific (different browsers have separate data)
- Not synced to the cloud

To backup your projects:
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Copy the "projects" key value and save it

To restore from backup:
1. Open DevTools
2. Go to Application → Local Storage
3. Create/update the "projects" key with your backed-up JSON

## Browser Support

Works on all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Tips for Success

1. **Add High-Quality Descriptions**: The design process section is what makes projects stand out
2. **Keep Descriptions Concise**: Use short descriptions for cards, detailed for project pages
3. **List Real Technologies**: Be specific about what you actually used
4. **Include Links**: If you have GitHub repos or live demos, add them
5. **Update Regularly**: Add new projects as you complete them

## Future Enhancements

Potential improvements you could add:
- Backend database integration (move from localStorage to a server)
- Authentication for admin panel
- Image gallery for project screenshots
- Comments or feedback system
- Search functionality
- Project categories/tags
- Dark mode

## License

Feel free to modify and use this portfolio template as you wish.

---

Happy showcasing! 🚀
