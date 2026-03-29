# BuildMark Construction Portfolio

A fully professional, production-ready construction company portfolio website template built with ONLY HTML, CSS, and Vanilla JavaScript. Designed for a simple, bold, industrial-luxury vibe to represent premium, structural integrity and high standards.

---

## 🚀 Features

- **No Frameworks:** Pure HTML5, CSS3, and Vanilla JavaScript.
- **Premium Design:** "Industrial-luxury" aesthetic using specific Google Fonts (Bebas Neue, Cormorant Garamond, DM Sans, Barlow Condensed).
- **CSS Custom Properties:** Highly maintainable color scheme implementation.
- **Micro-Animations:** Pure CSS hover states, parallax scrolling, custom cursors, noise textures, and intersection observer scroll reveals.
- **Interactive Filtering:** JavaScript-driven portfolio gallery filtering by category.
- **Custom Carousel:** Vanilla JS infinite testimonial slider.
- **Fully Responsive:** Layout adapts perfectly to desktops, tablets, and mobile devices natively.
- **Integrated EmailJS:** Ready-to-use asynchronous contact form utilizing EmailJS to deliver emails straight to your inbox without a backend.

---

## 🛠 File Structure
```
construction-co/
├── index.html       # The main entry document 
├── css/
│   └── style.css    # Central styling containing variables, resets, responsive layout
├── js/
│   └── main.js      # Core logic handling scroll features, sliders, and form logic
├── assets/
│   └── images/      # Folder for adding local images/favicon (currently uses unsplash CDNs)
└── README.md
```

---

## ⚙️ Setup & Customization

### 1. Replacing Placeholder Images
All images currently link to placeholder Unsplash images via URLs in the `href` / `src` tags within the `index.html` file (e.g. `src="https://images.unsplash.com/...""`).
To replace these:
1. Place your actual image files inside the `assets/images` directory.
2. Search through `index.html` and replace the Unsplash URLs with relative paths like `src="assets/images/my-image.jpg"`.
3. Some images are also implemented in `css/style.css` natively:
   - Search for `.hero-bg` inside `css/style.css` and update its `background-image` value to your new hero background source.

### 2. EmailJS Configuration
The contact form uses [EmailJS](https://www.emailjs.com/) to process form submissions directly from the browser. Follow these steps to set it up:

1. **Sign Up:** Go to emailjs.com and create a free account.
2. **Add Email Service:** Connect your email provider (e.g. Gmail). This will give you a **Service ID**.
3. **Create Template:** Create an email template configuring how you'd like your leads to look when they arrive in your inbox. Note down the **Template ID**.
4. **Update Keys in Code:**
   - In `index.html` (inside the `<head>` section), find `emailjs.init("YOUR_PUBLIC_KEY");`. Replace `YOUR_PUBLIC_KEY` with your actual public key (found in the Account settings on EmailJS).
   - In `js/main.js` (around line 324), search for the `emailjs.sendForm` block:
     ```javascript
     emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
     ```
     Replace ``YOUR_SERVICE_ID`` and ``YOUR_TEMPLATE_ID`` with your respective IDs.

---

## 🌐 Deployment (Vercel)

Since this project consists strictly of static files, you can deploy it instantly on a platform like Vercel at zero cost.

### Steps to Deploy on Vercel:

1. **Push to GitHub / GitLab / Bitbucket**: First, upload these project files to a clean repository on GitHub.
2. **Login to Vercel**: 
   - Navigate to [Vercel.com](https://vercel.com/) and create a free account.
3. **Import Project**: 
   - Click **Add New...** > **Project** and authorize access to your GitHub account to let Vercel find the new repository.
4. **Deploy**: 
   - Click **Import** on your new repository. 
   - Since there are no build scripts or frameworks, all default settings provided by Vercel are perfectly fine. 
   - Click **Deploy**.
5. **Live Site**: In under a minute, Vercel will host your site on a globally distributing CDN and provide a live URL!

---

## 📝 License
Built specifically as a customizable template. Feel free to modify, extend, and deploy for commercial or personal projects!
# Buildmark-constructions
