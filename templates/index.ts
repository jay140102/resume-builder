import { Resume } from '../types/resume';
import { generateBlackWhiteMinimalTemplate } from './black-white-minimal';
import { generateFresherCleanTemplate } from './fresher-clean';
import { generateMinimalATSTemplate } from './minimal-ats';
import { generateProfessionalTemplate } from './professional';

export const getTemplateHTML = (resume: Resume): string => {
    const template = resume.selectedTemplate;

    switch (template) {
        case 'minimal-ats':
            return generateMinimalATSTemplate(resume);
        case 'professional':
            return generateProfessionalTemplate(resume);
        case 'fresher-clean':
            return generateFresherCleanTemplate(resume);
        case 'black-white-minimal':
            return generateBlackWhiteMinimalTemplate(resume);
        default:
            return generateMinimalATSTemplate(resume);
    }
};

export {
    generateBlackWhiteMinimalTemplate, generateFresherCleanTemplate, generateMinimalATSTemplate,
    generateProfessionalTemplate
};

