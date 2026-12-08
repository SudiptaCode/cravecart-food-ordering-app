# 🍴 CraveCart

### Find your next favorite bite.

CraveCart is a responsive food-ordering app built with React. Browse a menu of popular dishes, search by name, filter by category, and manage items in a shopping cart.

## Features

- Search the menu by dish name
- Browse categories including breakfast, soups, pasta, main courses, pizza, and burgers
- See dish photos, prices, and vegetarian or non-vegetarian labels
- Add dishes to the cart, change quantities, and remove items
- Review the subtotal, delivery fee, taxes, and total
- Responsive layout for desktop and mobile screens

> **Note:** This is a front-end demo. Placing an order displays a confirmation message, but there is no payment processing, backend, or real order submission. Cart contents are kept in app state and reset when the page is refreshed.

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/) and React Redux
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Toastify](https://fkhadra.github.io/react-toastify/)

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- Git

### Run locally

Clone the repository, then install dependencies and start the development server:

```bash
git clone https://github.com/YOUR-USERNAME/cravecart-food-ordering-app.git
cd cravecart-food-ordering-app
npm ci
npm run dev
```

Replace `YOUR-USERNAME` with your GitHub username. Vite will print the local URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Deploy to Netlify

1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new project** and import the repository.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.
5. Deploy the site. Netlify can build and deploy future updates when you push to your connected branch.

## Project structure

```text
src/
├── assets/       # Dish images
├── components/   # Navigation and food cards
├── context/      # Shared UI and menu state
├── pages/        # Home page
├── redux/        # Shopping-cart state
├── App.jsx
├── Category.jsx  # Menu categories
└── food.js       # Sample dish data
```

---

Made with 💚 for food lovers.
