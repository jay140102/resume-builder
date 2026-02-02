import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { getTemplateHTML } from '../templates';
import { Resume } from '../types/resume';
import { addWatermark } from './watermark';

export interface PDFOptions {
    resume: Resume;
    isPremium: boolean;
}

export const generatePDF = async ({ resume, isPremium }: PDFOptions): Promise<string> => {
    try {
        // Get the HTML template based on selected template
        let html = getTemplateHTML(resume);

        // Add watermark for free users
        if (!isPremium) {
            html = addWatermark(html);
        }

        // Generate PDF
        const { uri } = await Print.printToFileAsync({
            html,
            base64: false,
        });

        return uri;
    } catch (error) {
        console.error('PDF Generation Error:', error);
        throw new Error('Failed to generate PDF');
    }
};

export const sharePDF = async (uri: string, fileName: string = 'resume.pdf') => {
    try {
        const isAvailable = await Sharing.isAvailableAsync();

        if (!isAvailable) {
            throw new Error('Sharing is not available on this device');
        }

        await Sharing.shareAsync(uri, {
            mimeType: 'application/pdf',
            dialogTitle: 'Share Resume',
            UTI: 'com.adobe.pdf',
        });
    } catch (error) {
        console.error('PDF Sharing Error:', error);
        throw new Error('Failed to share PDF');
    }
};

export const generateAndSharePDF = async (options: PDFOptions) => {
    const uri = await generatePDF(options);
    const fileName = `${options.resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
    await sharePDF(uri, fileName);
    return uri;
};
