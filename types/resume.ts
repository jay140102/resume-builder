// Core Resume Data Types

export type ResumeType = 'fresher' | 'experienced';
export type TemplateType = 'minimal-ats' | 'professional' | 'fresher-clean' | 'black-white-minimal';

export interface PersonalInfo {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    portfolio?: string;
    summary?: string;
    photo?: string; // Base64 encoded image or URI
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    gpa?: string;
    achievements?: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    responsibilities: string[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
    startDate?: string;
    endDate?: string;
}

export interface Skill {
    id: string;
    category: string;
    items: string[];
}

export interface Certification {
    id: string;
    name: string;
    issuer: string;
    date: string;
    credentialId?: string;
}

export interface Resume {
    id: string;
    type: ResumeType;
    personalInfo: PersonalInfo;
    education: Education[];
    experience: Experience[];
    projects: Project[];
    skills: Skill[];
    certifications: Certification[];
    selectedTemplate: TemplateType;
    createdAt: string;
    updatedAt: string;
}

export interface PremiumStatus {
    isPremium: boolean;
    purchaseDate?: string;
    expiryDate?: string;
    type?: 'lifetime' | 'yearly';
}

export interface AppState {
    hasCompletedOnboarding: boolean;
    currentResumeId: string | null;
    selectedTemplate: TemplateType;
}
