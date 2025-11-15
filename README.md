# QR Code Generator

A modern, user-friendly QR code generator built with React and Vite. Generate QR codes from any URL or text with customizable colors and sizes.

## Features

- Generate QR codes from URLs or text
- Customize QR code size (128px - 512px)
- Change foreground and background colors
- Download QR codes as PNG images
- Responsive design for mobile and desktop
- Beautiful gradient UI with smooth animations

## Tech Stack

- React 18
- Vite
- qrcode.react

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Build

Build for production:
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deploy to Cloudflare Pages

### Option 1: Deploy via Cloudflare Dashboard (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com)

3. Go to **Pages** > **Create a project**

4. Connect your Git repository

5. Configure build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

6. Click **Save and Deploy**

Your QR code generator will be live in minutes!

### Option 2: Deploy via Wrangler CLI

1. Install Wrangler globally:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Build your project:
```bash
npm run build
```

4. Deploy to Cloudflare Pages:
```bash
wrangler pages deploy dist --project-name=qr-code-generator
```

### Option 3: Direct Upload

1. Build your project:
```bash
npm run build
```

2. Go to **Cloudflare Dashboard** > **Pages** > **Create a project** > **Direct Upload**

3. Upload the `dist` folder

## Environment Variables

No environment variables needed! This is a fully client-side application.

## Usage

1. Enter any URL or text in the input field
2. The QR code will be generated instantly
3. Adjust the size using the slider
4. Change colors using the color pickers
5. Click "Download QR Code" to save as PNG

## License

MIT
