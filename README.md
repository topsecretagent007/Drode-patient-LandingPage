# Drode Patient Landing Page

A modern, responsive healthcare landing page built with Next.js, TypeScript, and Tailwind CSS. This landing page showcases Drode's comprehensive healthcare platform with telemedicine, AI-powered diagnostics, and patient management features.

## 🚀 Features

- **Modern Design**: Clean, professional healthcare-focused design
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Components**: Engaging animations and interactive elements
- **SEO Optimized**: Built with Next.js for optimal search engine performance
- **TypeScript**: Type-safe development with full TypeScript support
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Smooth animations and transitions
- **Accessibility**: WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & Poppins (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Drode-patient-LandingPage
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🏗️ Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── Features.tsx       # Features showcase
│   ├── About.tsx          # About section
│   ├── Services.tsx       # Services grid
│   ├── Testimonials.tsx   # Patient testimonials
│   ├── CTA.tsx            # Call-to-action
│   └── Footer.tsx         # Footer
├── lib/                   # Utility functions
│   └── utils.ts           # Helper utilities
└── public/                # Static assets
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
- Primary: Blue gradient
- Secondary: Purple gradient  
- Accent: Green for success states

### Content
Update the content in each component file to match your specific healthcare services and branding.

### Images
Replace placeholder images in the components with your own healthcare imagery.

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: support@drode.xyz
- Website: https://drode.xyz

---

Built with ❤️ for better healthcare experiences.