import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Resume, ResumeType, TemplateType } from '../types/resume';

interface ResumeStore {
    resumes: Resume[];
    currentResumeId: string | null;

    // Actions
    createResume: (type: ResumeType) => string;
    updateResume: (id: string, updates: Partial<Resume>) => void;
    deleteResume: (id: string) => void;
    setCurrentResume: (id: string | null) => void;
    getCurrentResume: () => Resume | null;
    selectTemplate: (template: TemplateType) => void;
}

const createEmptyResume = (type: ResumeType): Resume => {
    const now = new Date().toISOString();
    return {
        id: `resume_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        type,
        personalInfo: {
            fullName: '',
            email: '',
            phone: '',
            location: '',
        },
        education: [],
        experience: [],
        projects: [],
        skills: [],
        certifications: [],
        selectedTemplate: 'minimal-ats',
        createdAt: now,
        updatedAt: now,
    };
};

export const useResumeStore = create<ResumeStore>()(
    persist(
        (set, get) => ({
            resumes: [],
            currentResumeId: null,

            createResume: (type: ResumeType) => {
                const newResume = createEmptyResume(type);
                set((state) => ({
                    resumes: [...state.resumes, newResume],
                    currentResumeId: newResume.id,
                }));
                return newResume.id;
            },

            updateResume: (id: string, updates: Partial<Resume>) => {
                set((state) => ({
                    resumes: state.resumes.map((resume) =>
                        resume.id === id
                            ? { ...resume, ...updates, updatedAt: new Date().toISOString() }
                            : resume
                    ),
                }));
            },

            deleteResume: (id: string) => {
                set((state) => ({
                    resumes: state.resumes.filter((resume) => resume.id !== id),
                    currentResumeId: state.currentResumeId === id ? null : state.currentResumeId,
                }));
            },

            setCurrentResume: (id: string | null) => {
                set({ currentResumeId: id });
            },

            getCurrentResume: () => {
                const state = get();
                return state.resumes.find((r) => r.id === state.currentResumeId) || null;
            },

            selectTemplate: (template: TemplateType) => {
                const state = get();
                if (state.currentResumeId) {
                    get().updateResume(state.currentResumeId, { selectedTemplate: template });
                }
            },
        }),
        {
            name: 'resume-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
