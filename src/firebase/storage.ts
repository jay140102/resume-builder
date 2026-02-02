import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from './firebase';

/**
 * Upload a resume PDF to Firebase Storage
 * @param userId User ID for organizing storage
 * @param resumeId Resume ID for filename
 * @param fileUri Local file URI of the PDF
 * @returns Download URL of the uploaded PDF
 */
export const uploadResumePDF = async (
    userId: string,
    resumeId: string,
    fileUri: string
): Promise<string> => {
    try {
        console.log('Uploading PDF to Firebase Storage...');

        // Read file as blob
        const response = await fetch(fileUri);
        const blob = await response.blob();

        // Create storage reference
        const storageRef = ref(storage, `resumes/${userId}/${resumeId}.pdf`);

        // Upload file
        await uploadBytes(storageRef, blob, {
            contentType: 'application/pdf',
        });

        // Get download URL
        const downloadURL = await getDownloadURL(storageRef);
        console.log('PDF uploaded successfully:', downloadURL);

        return downloadURL;
    } catch (error) {
        console.error('PDF upload failed:', error);
        throw error;
    }
};

/**
 * Delete a resume PDF from Firebase Storage
 * @param userId User ID
 * @param resumeId Resume ID
 */
export const deleteResumePDF = async (
    userId: string,
    resumeId: string
): Promise<void> => {
    try {
        const storageRef = ref(storage, `resumes/${userId}/${resumeId}.pdf`);
        await deleteObject(storageRef);
        console.log('PDF deleted from Storage:', resumeId);
    } catch (error) {
        console.error('Error deleting PDF:', error);
        throw error;
    }
};

/**
 * Get the download URL for a resume PDF
 * @param userId User ID
 * @param resumeId Resume ID
 * @returns Download URL or null if not found
 */
export const getResumePDFUrl = async (
    userId: string,
    resumeId: string
): Promise<string | null> => {
    try {
        const storageRef = ref(storage, `resumes/${userId}/${resumeId}.pdf`);
        const url = await getDownloadURL(storageRef);
        return url;
    } catch (error: any) {
        if (error.code === 'storage/object-not-found') {
            return null;
        }
        console.error('Error getting PDF URL:', error);
        throw error;
    }
};
