# Tropical Concert Splash Page

A cinematic, high-performance splash page for an upcoming concert, featuring a dynamic countdown timer and a tropical aesthetic inspired by world-class stage designs.

## Local Build Instructions

Follow these steps to set up and run the project on your local machine.

### Prerequisites

- **Node.js**: Version 18.0.0 or higher.
- **npm**: Usually comes with Node.js.

### 1. Install Dependencies

Open your terminal in the project root directory and run:

```bash
npm install
```

### 2. Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### 3. Build for Production

To create an optimized production build:

```bash
npm run build
```

This will generate a `dist/` folder containing the static assets (HTML, CSS, JS).

---

## Deployment to a PHP Web Server

Since this is a modern React application, it builds into **static files**. A "typical web server with PHP" (like Apache or Nginx) is perfectly suited to serve these files.

### Step-by-Step Deployment

1. **Build the project**: Run `npm run build` locally.
2. **Prepare the `dist` folder**: Locate the `dist/` directory in your project root.
3. **Upload via FTP/SFTP**:
   - Connect to your web server.
   - Navigate to your public directory (usually `public_html`, `www`, or `/var/www/html`).
   - Upload the **contents** of the `dist/` folder to this directory.
4. **PHP Integration (Optional)**:
   - If you need to include this splash page within an existing PHP site, you can rename `index.html` to `index.php`.
   - Ensure the paths to the assets (in the `<script>` and `<link>` tags) remain correct relative to the root.
5. **Handling Client-Side Routing**:
   - If you add more pages using React Router, you may need an `.htaccess` file (for Apache) to redirect all requests to `index.html` so React can handle the routing:
     ```apache
     <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /
       RewriteRule ^index\.html$ - [L]
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /index.html [L]
     </IfModule>
     ```

### Server Requirements
- **PHP**: Not strictly required for the splash page itself, but the server must be configured to serve `.html` or `.php` files.
- **HTTPS**: Recommended for performance and security.
