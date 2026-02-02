import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    serverTimestamp,
    setDoc,
    updateDoc,
    where
} from 'firebase/firestore';
import { Resume } from '../../types/resume';
import { firestore } from './firebase';

const RESUMES_COLLECTION = 'resumes';

/**
 * Save a new resume to Firestore
 */
export const saveResume = async (resume: Resume, userId: string): Promise<void> => {
    try {
        const resumeRef = doc(firestore, RESUMES_COLLECTION, resume.id);
        await setDoc(resumeRef, {
            ...resume,
            userId,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        console.log('Resume saved to Firestore:', resume.id);
    } catch (error) {
        console.error('Error saving resume:', error);
        throw error;
    }
};

/**
 * Update an existing resume in Firestore
 */
export const updateResume = async (
    resumeId: string,
    data: Partial<Resume>
): Promise<void> => {
    try {
        const resumeRef = doc(firestore, RESUMES_COLLECTION, resumeId);
        await updateDoc(resumeRef, {
            ...data,
            updatedAt: serverTimestamp(),
        });
        console.log('Resume updated in Firestore:', resumeId);
    } catch (error) {
        console.error('Error updating resume:', error);
        throw error;
    }
};

/**
 * Get all resumes for a specific user
 */
export const getResumesByUser = async (userId: string): Promise<Resume[]> => {
    try {
        const q = query(
            collection(firestore, RESUMES_COLLECTION),
            where('userId', '==', userId)
        );
        const snapshot = await getDocs(q);
        const resumes = snapshot.docs.map((doc) => doc.data() as Resume);
        console.log(`Loaded ${resumes.length} resumes from Firestore`);
        return resumes;
    } catch (error) {
        console.error('Error fetching resumes:', error);
        throw error;
    }
};

/**
 * Get a single resume by ID
 */
export const getResumeById = async (resumeId: string): Promise<Resume | null> => {
    try {
        const resumeRef = doc(firestore, RESUMES_COLLECTION, resumeId);
        const snapshot = await getDoc(resumeRef);

        if (snapshot.exists()) {
            return snapshot.data() as Resume;
        }
        return null;
    } catch (error) {
        console.error('Error fetching resume:', error);
        throw error;
    }
};

/**
 * Delete a resume from Firestore
 */
export const deleteResume = async (resumeId: string): Promise<void> => {
    try {
        const resumeRef = doc(firestore, RESUMES_COLLECTION, resumeId);
        await deleteDoc(resumeRef);
        console.log('Resume deleted from Firestore:', resumeId);
    } catch (error) {
        console.error('Error deleting resume:', error);
        throw error;
    }
};
