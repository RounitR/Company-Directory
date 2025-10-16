# Company Directory

A modern, responsive web application for discovering and exploring companies across various industries, locations, and sizes. Built with React, TypeScript, and TanStack Query for optimal performance and user experience.

## Features

- 🔍 **Smart Search**: Debounced search with real-time results
- 🏷️ **Advanced Filtering**: Filter by industry, location, company size, and founding year
- 📊 **Sorting Options**: Sort companies by name or founding year
- 📱 **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- ⚡ **Performance**: Efficient data fetching with caching and pagination
- 🎨 **Modern UI**: Clean, accessible interface with smooth animations

## Project info

**URL**: https://lovable.dev/projects/1dd8bd03-6141-4a00-8324-b59a0ff13a5a

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/1dd8bd03-6141-4a00-8324-b59a0ff13a5a) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev

# Step 5: (Optional) Start the JSON Server for development API
npm run api
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library with hooks and modern patterns
- **TanStack Query** - Data fetching and caching
- **shadcn/ui** - Modern, accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **JSON Server** - Mock REST API for development

## How can I deploy this project?

### Option 1: Lovable (Recommended)

Simply open [Lovable](https://lovable.dev/projects/1dd8bd03-6141-4a00-8324-b59a0ff13a5a) and click on Share -> Publish.

### Option 2: Netlify

1. Build the project:
   ```sh
   npm run build
   ```

2. Deploy the `dist` folder to Netlify:
   - Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)
   - Or connect your GitHub repository to Netlify for automatic deployments

3. The `public/_redirects` file is already configured for SPA routing.

### Option 3: Vercel

1. Install Vercel CLI:
   ```sh
   npm i -g vercel
   ```

2. Deploy:
   ```sh
   npm run build
   vercel --prod
   ```

### Option 4: Other Static Hosting

The application can be deployed to any static hosting service (GitHub Pages, Firebase Hosting, etc.) by building the project and serving the `dist` folder.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
