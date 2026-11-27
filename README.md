FateMorningStar – Personal Portfolio Website

A responsive personal portfolio website developed using React.js, JavaScript, and Vite. This project presents personal information, interests, skills, projects, and contact details through an interactive, component-based user interface.

The application demonstrates the use of reusable React components, client-side routing, React Hooks, interactive features, and automated deployment using GitHub Actions.

🌐 Live Website

Portfolio: https://fatemorningstar.github.io/fatemorningstar-react/

Repository: https://github.com/FateMorningStar/fatemorningstar-react

---

📌 Project Overview

The purpose of this project is to create a personal portfolio website that organizes information into separate pages and provides an accessible, responsive browsing experience.

The website is built using React rather than a collection of standalone HTML pages. Its interface is divided into reusable components and individual page components, making the application easier to organize, maintain, and update.

🛠️ Technologies and Tools

Technology| Purpose
React.js| Building the user interface using components
JavaScript (ES6+)| Application logic and interactive functionality
JSX| Writing UI structures within React components
HTML5| Basic web document structure
CSS3| Styling, layout, and responsive design
React Router| Navigation between application pages
React Hooks| Managing component state and behavior
Vite| Development server and production build tool
npm| Installing and managing project dependencies
GitHub| Source code repository and version control
GitHub Actions| Automating the build and deployment process
GitHub Pages| Hosting the published portfolio website

✨ Website Pages and Features

1. Home Page

- Introduces the portfolio and its owner.
- Displays the main profile presentation.
- Includes personal interests and introductory information.
- Provides navigation to other sections of the website.

2. About Page

- Presents additional personal information.
- Displays the profile image.
- Provides an overview of personal background and interests.

3. Work / Portfolio Page

- Showcases selected projects and activities.
- Displays project images and visual content.
- Organizes featured work and highlights.
- Includes an interactive image gallery.
- Uses a lightbox to display selected images in an enlarged view.

4. Contact Page

- Provides contact information.
- Displays links to external profiles or contact platforms.
- Allows visitors to access the available contact channels.

5. Budget Tracker

- Provides an interactive budget-tracking interface.
- Displays salary or income information.
- Displays expenses and the total amount.
- Uses React state to update displayed information when the user interacts with the tracker.

🧩 React Components and Architecture

The application uses a component-based structure. Components are separated according to their responsibilities and reused where appropriate.

Main Components

Component| Responsibility
"Header.jsx"| Navigation bar and menu interactions
"Footer.jsx"| Reusable footer section
"ImageLightbox.jsx"| Standalone image lightbox component

Page Components

Component| Responsibility
"Home.jsx"| Home page content
"About.jsx"| Personal information
"Work.jsx"| Projects, gallery, and portfolio highlights
"Contact.jsx"| Contact information and external links
"BudgetTracker.jsx"| Interactive budget tracker

Application Entry and Routing

"main.jsx"

- Serves as the entry point of the React application.
- Uses "createRoot()" from React DOM to render the application.
- Wraps the application in "React.StrictMode".

"App.jsx"

- Acts as the main application component.
- Uses "HashRouter", "Routes", and "Route" from React Router.
- Organizes the shared layout and page navigation.

⚙️ React Concepts Implemented

Component-Based Development

The interface is divided into smaller, reusable components instead of placing the entire application in one large file.

JSX

JSX is used to describe the structure and appearance of the user interface inside React components.

React Hooks

The project uses React Hooks, including:

- "useState" – Manages changing component data, such as menu states and budget tracker information.
- "useEffect" – Handles component side effects and behavior, including navigation-related interactions.

React Router

React Router provides navigation between the Home, About, Work, Contact, and Budget Tracker pages without requiring separate standalone HTML files.

Dynamic Rendering

JavaScript array methods such as ".map()" are used to render repeated content, including interests, gallery images, and contact information.

📁 Project Folder Structure

fatemorningstar-react/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   └── assets/
│       └── Images and static resources
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ImageLightbox.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Work.jsx
│   │   ├── Contact.jsx
│   │   └── BudgetTracker.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── favicon.svg
├── index.html
├── package.json
├── style.css
└── vite.config.js

🔄 How the Application Works

1. The browser loads "index.html".
2. "main.jsx" initializes the React application using "createRoot()".
3. "App.jsx" organizes the shared layout and page routes.
4. React Router determines which page component to display.
5. Components render the corresponding content and interface.
6. React Hooks manage interactive states and component behavior.
7. CSS styles the application and its responsive layout.

💻 Installation and Local Development

To run the project locally, make sure Node.js and npm are installed.

1. Clone the repository

git clone https://github.com/FateMorningStar/fatemorningstar-react.git

2. Navigate to the project directory

cd fatemorningstar-react

3. Install project dependencies

npm install

4. Start the development server

npm run dev

5. Open the local development URL

Vite will provide a local URL in the terminal. Open that URL in your browser to view the application.

6. Build the project for production

npm run build

The production-ready files are generated in the "dist/" directory.

🚀 Deployment and Hosting

The project is deployed through GitHub Pages with an automated GitHub Actions workflow.

The workflow is configured in:

".github/workflows/deploy.yml"

Deployment Process

1. Changes are pushed to the "main" branch.
2. GitHub Actions checks out the repository.
3. Node.js is configured.
4. Project dependencies are installed.
5. Vite builds the React application.
6. The generated "dist/" directory is uploaded as a GitHub Pages artifact.
7. The deployment job publishes the artifact to GitHub Pages.

The workflow also supports manual execution through the GitHub Actions interface.

🎯 Project Objectives

- Demonstrate practical knowledge of React.js.
- Apply component-based frontend development.
- Implement page navigation using React Router.
- Use React Hooks for interactive functionality.
- Organize source code into reusable and maintainable components.
- Develop a responsive personal portfolio.
- Deploy a React application using GitHub Pages and GitHub Actions.

👩‍💻 Developer

FateMorningStar

Personal portfolio project developed using React.js, JavaScript, CSS, and modern frontend development tools.

---

This project is maintained in the FateMorningStar GitHub repository.
