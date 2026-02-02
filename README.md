# Resume Builder - Expo React Native App

A production-ready ATS-friendly Resume Builder mobile app built with Expo, React Native, and TypeScript.

## Features

- ✅ **ATS-Optimized Templates** - 3 professional templates optimized for Applicant Tracking Systems
- ✅ **Offline-First** - Works completely offline with local data persistence
- ✅ **Multi-Step Form** - Intuitive step-by-step resume creation process
- ✅ **PDF Export** - Generate and share professional PDF resumes
- ✅ **Premium Features** - Monetization via in-app purchases (mock implementation)
- ✅ **TypeScript** - Fully typed for better development experience
- ✅ **State Management** - Zustand with AsyncStorage persistence

## Tech Stack

- **Framework**: Expo SDK 54
- **Language**: TypeScript
- **State Management**: Zustand
- **Storage**: AsyncStorage
- **PDF Generation**: expo-print
- **Navigation**: Expo Router
- **Sharing**: expo-sharing

## Project Structure

```
ResumeBuilder/
├── app/                      # Expo Router screens
│   ├── _layout.tsx          # Root layout
│   ├── index.tsx            # Entry point
│   ├── onboarding.tsx       # Onboarding screen
│   ├── resume-type.tsx      # Resume type selection
│   ├── editor.tsx           # Multi-step editor
│   ├── template-selection.tsx
│   ├── preview.tsx          # Resume preview
│   └── paywall.tsx          # Premium paywall
├── store/                   # Zustand stores
│   ├── resumeStore.ts       # Resume state management
│   └── appStore.ts          # App-level state
├── types/                   # TypeScript definitions
│   └── resume.ts            # Resume data types
├── templates/               # Resume HTML templates
│   ├── minimal-ats.ts
│   ├── professional.ts
│   ├── fresher-clean.ts
│   └── index.ts
├── utils/                   # Utility functions
│   ├── pdfGenerator.ts      # PDF generation logic
│   ├── watermark.ts         # Watermark handling
│   └── atsRules.ts          # ATS validation rules
└── constants/               # App constants
    ├── appTheme.ts          # Theme configuration
    └── templates.ts         # Template metadata
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Expo CLI installed globally: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npx expo start
```

3. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on physical device

## App Flow

1. **Onboarding** → Welcome screen with app features
2. **Resume Type Selection** → Choose between Fresher or Experienced
3. **Multi-Step Editor** → Fill in resume details:
   - Personal Information
   - Education
   - Work Experience (for experienced users)
   - Projects
   - Skills
   - Certifications
4. **Template Selection** → Choose from 3 ATS-friendly templates
5. **Preview** → Review resume with live preview
6. **Export** → Generate PDF (triggers paywall for free users)

## Resume Templates

### 1. Minimal ATS
- Clean, simple format
- Maximum ATS compatibility
- Best for: All users

### 2. Professional
- Balanced design with blue accents
- Clear section hierarchy
- Best for: Experienced professionals

### 3. Fresher Clean
- Education and projects focused
- Modern typography
- Best for: Fresh graduates

## Monetization

The app includes a mock paywall system with two pricing tiers:

- **Lifetime Access**: $9.99 one-time payment
- **Yearly Subscription**: $4.99/year

### Premium Features:
- Remove watermark from PDFs
- Access to all templates
- Unlimited exports
- Priority support

**Note**: The current implementation uses mock purchase logic. To integrate real in-app purchases, implement `expo-in-app-purchases` or RevenueCat.

## Data Persistence

All resume data is stored locally using AsyncStorage:
- Resumes persist across app sessions
- No account or login required
- Complete offline functionality

## PDF Generation

The app uses `expo-print` to generate PDFs:
- Converts resume data to HTML using selected template
- Applies ATS-safe formatting
- Adds watermark for free users
- Exports via native share sheet

## ATS Optimization

All templates follow ATS best practices:
- Standard fonts (Arial, Calibri, Helvetica)
- Simple, linear layout
- No tables, text boxes, or complex formatting
- Standard section headings
- Machine-readable text

## Development

### Adding a New Template

1. Create template file in `templates/`:
```typescript
export const generateNewTemplate = (resume: Resume): string => {
  // Return HTML string
};
```

2. Add to template registry in `templates/index.ts`
3. Update `constants/templates.ts` with metadata

### Extending the Editor

To add new resume sections:
1. Update `types/resume.ts` with new fields
2. Add form component in `app/editor.tsx`
3. Update templates to render new section

## Known Limitations

- WebView preview may have rendering differences from final PDF
- Mock in-app purchase implementation (needs real IAP integration)
- Template thumbnails use emoji placeholders (replace with actual images)

## Future Enhancements

- [ ] Real in-app purchase integration
- [ ] Cloud sync with user accounts
- [ ] More template options
- [ ] Resume analytics and ATS score
- [ ] Cover letter builder
- [ ] Multi-language support

## License

This project is created for demonstration purposes.

## Support

For issues or questions, please create an issue in the repository.
