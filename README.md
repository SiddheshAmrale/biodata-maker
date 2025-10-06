# Biodata Maker App - Complete Rebuild

A comprehensive marriage biodata maker application built with Next.js 15, TypeScript, and Tailwind CSS. This is a complete rebuild of the biodatamaker.app website with enhanced features and modern architecture.

## 🚀 Features

### Core Features
- **Comprehensive Form System**: Personal, family, and contact details with validation
- **Photo Upload**: Profile picture support with drag-and-drop interface
- **Template Gallery**: 10+ professionally designed templates
- **Template Preview**: Live preview before payment
- **Payment Integration**: Razorpay integration ready
- **PDF Generation**: Server-side PDF generation capability
- **Custom Fields**: Add/remove custom fields dynamically
- **Form Persistence**: Local storage for form data
- **Responsive Design**: Mobile-first approach

### Templates Available
1. **Traditional Orange** - Classic design with warm colors (₹199)
2. **Elegant Red** - Modern design with elegant styling (₹249)
3. **Modern Blue** - Contemporary professional design (₹299)
4. **Simple White** - Clean minimal design (Free)
5. **Floral Pink** - Beautiful floral design (₹199)
6. **Green Nature** - Nature-inspired design (₹199)
7. **Golden Luxury** - Luxurious design (₹299)
8. **Purple Royal** - Royal purple design (₹249)
9. **Brown Classic** - Classic brown design (₹199)
10. **Blue Ocean** - Ocean-inspired design (₹199)

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **State Management**: Zustand with persistence
- **Form Validation**: Zod
- **File Upload**: React Dropzone
- **PDF Generation**: jsPDF + html2canvas
- **Payment**: Razorpay integration ready
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx           # Main page component
│   ├── globals.css        # Global styles
│   └── ClientBody.tsx    # Client-side body wrapper
├── components/
│   ├── ui/                # Shadcn/ui components
│   ├── BiodataForm.tsx    # Main form component
│   ├── PhotoUpload.tsx    # Photo upload component
│   ├── TemplateGallery.tsx # Template selection
│   ├── TemplatePreview.tsx # Template preview modal
│   └── PaymentModal.tsx   # Payment processing
├── lib/
│   ├── types.ts          # TypeScript interfaces
│   ├── validation.ts     # Form validation schemas
│   ├── templates.ts      # Template definitions
│   ├── store.ts          # Zustand store
│   └── utils.ts          # Utility functions
└── public/
    └── template-images/   # Template preview images
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd biodata-maker-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Razorpay Configuration
NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### Template Images
Template images are stored in `/public/template-images/`. Each template should have:
- `template-bg-{id}.png` - Main template image
- Preview images for the gallery

## 📱 Usage

### 1. Form Filling
- Fill in personal details (name, DOB, place of birth are required)
- Add family information
- Provide contact details
- Upload a profile photo (optional, up to 20MB)
- Add custom fields if needed

### 2. Template Selection
- Browse through available templates
- Preview templates with your data
- Select your preferred template
- View pricing and features

### 3. Payment & Download
- Complete payment through Razorpay
- Download your biodata as PDF
- Share or print your biodata

## 🎨 Customization

### Adding New Templates
1. Add template definition in `src/lib/templates.ts`
2. Add template image to `/public/template-images/`
3. Implement template rendering in `TemplatePreview.tsx`

### Styling
- Global styles: `src/app/globals.css`
- Component styles: Tailwind CSS classes
- Theme customization: `tailwind.config.ts`

### Form Fields
- Add new fields in `src/lib/types.ts`
- Update validation in `src/lib/validation.ts`
- Modify form component in `src/components/BiodataForm.tsx`

## 🔒 Security Features

- Form validation with Zod
- File upload restrictions (size, type)
- XSS protection
- CSRF protection
- Secure payment processing

## 📊 Performance

- Server-side rendering (SSR)
- Image optimization
- Code splitting
- Lazy loading
- Caching strategies

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npm run type-check

# Build for production
npm run build
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder
3. Configure redirects for SPA routing

### Manual Deployment
1. Build: `npm run build`
2. Start: `npm run start`
3. Configure reverse proxy (nginx/Apache)

## 📈 Analytics & Monitoring

- Google Analytics integration ready
- Error tracking with Sentry (optional)
- Performance monitoring
- User behavior analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@biodatamaker.app
- GitHub Issues: Create an issue in the repository

## 🔄 Changelog

### Version 1.0.0 (Current)
- Complete rebuild from scratch
- Modern Next.js 15 architecture
- Enhanced form system
- Template gallery with previews
- Payment integration ready
- PDF generation capability
- Responsive design
- TypeScript support
- State management with Zustand

## 🎯 Roadmap

### Phase 1 (Completed)
- ✅ Core form system
- ✅ Template gallery
- ✅ Payment integration
- ✅ PDF generation

### Phase 2 (Planned)
- [ ] Multi-language support
- [ ] Advanced template editor
- [ ] User accounts
- [ ] Template marketplace
- [ ] Mobile app

### Phase 3 (Future)
- [ ] AI-powered suggestions
- [ ] Social sharing
- [ ] Analytics dashboard
- [ ] API for third-party integrations

---

**Built with ❤️ for helping people create beautiful marriage biodatas**