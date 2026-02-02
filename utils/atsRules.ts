/**
 * ATS (Applicant Tracking System) Rules and Validation
 * These rules ensure resumes are machine-readable and ATS-friendly
 */

export const ATS_RULES = {
    // Recommended fonts that are ATS-safe
    SAFE_FONTS: [
        'Arial',
        'Calibri',
        'Cambria',
        'Garamond',
        'Georgia',
        'Helvetica',
        'Times New Roman',
        'Trebuchet MS',
    ],

    // Font size recommendations
    FONT_SIZES: {
        name: '20-24px',
        sectionHeading: '14-16px',
        body: '10-12px',
    },

    // Avoid these elements
    AVOID: [
        'Tables for layout',
        'Text boxes',
        'Headers and footers',
        'Images (except simple logos)',
        'Graphics and charts',
        'Columns',
        'Special characters',
    ],

    // Standard section headings ATS systems recognize
    STANDARD_HEADINGS: [
        'Contact Information',
        'Professional Summary',
        'Work Experience',
        'Education',
        'Skills',
        'Certifications',
        'Projects',
    ],
};

/**
 * Validates if text contains ATS-friendly content
 */
export const validateATSContent = (text: string): boolean => {
    // Check for special characters that might confuse ATS
    const problematicChars = /[^\w\s.,;:()\-@+#]/g;
    return !problematicChars.test(text);
};

/**
 * Sanitizes text to be ATS-friendly
 */
export const sanitizeForATS = (text: string): string => {
    return text
        .replace(/[^\w\s.,;:()\-@+#]/g, '') // Remove special characters
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
};

/**
 * Formats date in ATS-friendly format
 */
export const formatATSDate = (date: string): string => {
    if (!date) return '';

    // Convert to MM/YYYY format which is widely recognized
    try {
        const d = new Date(date);
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${month}/${year}`;
    } catch {
        return date;
    }
};

/**
 * Validates resume structure for ATS compatibility
 */
export const validateResumeStructure = (resume: any): string[] => {
    const warnings: string[] = [];

    // Check for required sections
    if (!resume.personalInfo?.fullName) {
        warnings.push('Missing full name');
    }
    if (!resume.personalInfo?.email) {
        warnings.push('Missing email address');
    }
    if (!resume.personalInfo?.phone) {
        warnings.push('Missing phone number');
    }
    if (resume.education?.length === 0) {
        warnings.push('No education entries');
    }

    return warnings;
};
