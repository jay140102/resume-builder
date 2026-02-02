import { TemplateType } from '../types/resume';

export const TEMPLATES = {
    'minimal-ats': {
        id: 'minimal-ats',
        name: 'Minimal ATS',
        description: 'Clean, simple format optimized for ATS parsing',
        thumbnail: require('../assets/templates/minimal-ats.png'),
        isPremium: false,
    },
    'professional': {
        id: 'professional',
        name: 'Professional',
        description: 'Balanced design with clear sections',
        thumbnail: require('../assets/templates/professional.png'),
        isPremium: false,
    },
    'fresher-clean': {
        id: 'fresher-clean',
        name: 'Fresher Clean',
        description: 'Perfect for fresh graduates and entry-level',
        thumbnail: require('../assets/templates/fresher-clean.png'),
        isPremium: false,
    },
    'black-white-minimal': {
        id: 'black-white-minimal',
        name: 'Black & White Minimal',
        description: 'Modern design with dark sidebar and clean layout',
        thumbnail: require('../assets/templates/black-white-minimal.png'),
        isPremium: false,
    },
} as const;

export const getTemplateById = (id: TemplateType) => {
    return TEMPLATES[id];
};

export const getAllTemplates = () => {
    return Object.values(TEMPLATES);
};
