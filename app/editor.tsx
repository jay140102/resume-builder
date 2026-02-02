import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useResumeStore } from '../store/resumeStore';
import { Certification, Education, Experience, Project, Skill } from '../types/resume';

type FormStep = 'personal' | 'education' | 'experience' | 'projects' | 'skills' | 'certifications';

export default function EditorScreen() {
    const router = useRouter();
    const { getCurrentResume, updateResume } = useResumeStore();
    const resume = getCurrentResume();

    const [currentStep, setCurrentStep] = useState<FormStep>('personal');

    if (!resume) {
        router.replace('/resume-type');
        return null;
    }

    const steps: FormStep[] = resume.type === 'experienced'
        ? ['personal', 'education', 'experience', 'projects', 'skills', 'certifications']
        : ['personal', 'education', 'projects', 'skills', 'certifications'];

    const currentStepIndex = steps.indexOf(currentStep);
    const isLastStep = currentStepIndex === steps.length - 1;

    const handleNext = () => {
        if (isLastStep) {
            router.push('/template-selection');
        } else {
            setCurrentStep(steps[currentStepIndex + 1]);
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            setCurrentStep(steps[currentStepIndex - 1]);
        } else {
            router.back();
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 'personal':
                return <PersonalInfoForm resume={resume} updateResume={updateResume} />;
            case 'education':
                return <EducationForm resume={resume} updateResume={updateResume} />;
            case 'experience':
                return <ExperienceForm resume={resume} updateResume={updateResume} />;
            case 'projects':
                return <ProjectsForm resume={resume} updateResume={updateResume} />;
            case 'skills':
                return <SkillsForm resume={resume} updateResume={updateResume} />;
            case 'certifications':
                return <CertificationsForm resume={resume} updateResume={updateResume} />;
            default:
                return null;
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.header}>
                <Text style={styles.title}>Create Resume</Text>
                <View style={styles.progressBar}>
                    {steps.map((step, index) => (
                        <View
                            key={step}
                            style={[
                                styles.progressDot,
                                index <= currentStepIndex && styles.progressDotActive,
                            ]}
                        />
                    ))}
                </View>
                <Text style={styles.stepTitle}>{getStepTitle(currentStep)}</Text>
            </View>

            <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
                {renderStep()}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                    <Text style={styles.nextButtonText}>{isLastStep ? 'Continue' : 'Next'}</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

function getStepTitle(step: FormStep): string {
    const titles: Record<FormStep, string> = {
        personal: 'Personal Information',
        education: 'Education',
        experience: 'Work Experience',
        projects: 'Projects',
        skills: 'Skills',
        certifications: 'Certifications',
    };
    return titles[step];
}

// Personal Info Form Component
function PersonalInfoForm({ resume, updateResume }: any) {
    const [formData, setFormData] = useState(resume.personalInfo);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setFormData(resume.personalInfo);
    }, [resume.personalInfo]);

    const handleChange = (field: string, value: string) => {
        const updated = { ...formData, [field]: value };
        setFormData(updated);
        updateResume(resume.id, { personalInfo: updated });
    };

    const pickImage = async () => {
        // Request permission
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permission Required', 'Please grant camera roll permissions to upload a photo.');
            return;
        }

        // Launch image picker
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
            base64: true,
        });

        if (!result.canceled && result.assets[0].base64) {
            const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
            handleChange('photo', base64Image);
        }
    };

    const removePhoto = () => {
        handleChange('photo', '');
    };

    return (
        <View style={styles.formSection}>
            {/* Photo Upload Section */}
            <View style={styles.photoSection}>
                <Text style={styles.label}>Profile Photo (Optional)</Text>
                <Text style={styles.photoHint}>Recommended for templates with photo support</Text>

                {formData.photo ? (
                    <View style={styles.photoPreviewContainer}>
                        <Image
                            source={{ uri: formData.photo }}
                            style={styles.photoPreview}
                        />
                        <TouchableOpacity
                            style={styles.removePhotoButton}
                            onPress={removePhoto}
                        >
                            <Text style={styles.removePhotoText}>Remove Photo</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={styles.uploadPhotoButton}
                        onPress={pickImage}
                    >
                        <Text style={styles.uploadPhotoIcon}>📷</Text>
                        <Text style={styles.uploadPhotoText}>Upload Photo</Text>
                    </TouchableOpacity>
                )}
            </View>

            <FormInput
                label="Full Name *"
                value={formData.fullName}
                onChangeText={(value) => handleChange('fullName', value)}
                placeholder="John Doe"
            />
            <FormInput
                label="Email *"
                value={formData.email}
                onChangeText={(value) => handleChange('email', value)}
                placeholder="john.doe@email.com"
                keyboardType="email-address"
            />
            <FormInput
                label="Phone *"
                value={formData.phone}
                onChangeText={(value) => handleChange('phone', value)}
                placeholder="+1 234 567 8900"
                keyboardType="phone-pad"
            />
            <FormInput
                label="Location *"
                value={formData.location}
                onChangeText={(value) => handleChange('location', value)}
                placeholder="New York, NY"
            />
            <FormInput
                label="LinkedIn"
                value={formData.linkedin || ''}
                onChangeText={(value) => handleChange('linkedin', value)}
                placeholder="linkedin.com/in/johndoe"
            />
            <FormInput
                label="Portfolio"
                value={formData.portfolio || ''}
                onChangeText={(value) => handleChange('portfolio', value)}
                placeholder="johndoe.com"
            />
            <FormInput
                label="Professional Summary"
                value={formData.summary || ''}
                onChangeText={(value) => handleChange('summary', value)}
                placeholder="Brief overview of your professional background..."
                multiline
                numberOfLines={4}
            />
        </View>
    );
}

// Education Form Component
function EducationForm({ resume, updateResume }: any) {
    const [education, setEducation] = useState<Education[]>(resume.education);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setEducation(resume.education);
    }, [resume.education]);

    const addEducation = () => {
        const newEdu: Education = {
            id: `edu_${Date.now()}`,
            institution: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
        };
        const updated = [...education, newEdu];
        setEducation(updated);
        updateResume(resume.id, { education: updated });
    };

    const removeEducation = (id: string) => {
        const updated = education.filter((e) => e.id !== id);
        setEducation(updated);
        updateResume(resume.id, { education: updated });
    };

    const updateEducation = (id: string, field: string, value: string) => {
        const updated = education.map((e) =>
            e.id === id ? { ...e, [field]: value } : e
        );
        setEducation(updated);
        updateResume(resume.id, { education: updated });
    };

    return (
        <View style={styles.formSection}>
            {education.map((edu, index) => (
                <View key={edu.id} style={styles.arrayItem}>
                    <View style={styles.arrayItemHeader}>
                        <Text style={styles.arrayItemTitle}>Education {index + 1}</Text>
                        {education.length > 1 && (
                            <TouchableOpacity onPress={() => removeEducation(edu.id)}>
                                <Text style={styles.removeButton}>Remove</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    <FormInput
                        label="Institution *"
                        value={edu.institution}
                        onChangeText={(value) => updateEducation(edu.id, 'institution', value)}
                        placeholder="University Name"
                    />
                    <FormInput
                        label="Degree *"
                        value={edu.degree}
                        onChangeText={(value) => updateEducation(edu.id, 'degree', value)}
                        placeholder="Bachelor of Science"
                    />
                    <FormInput
                        label="Field of Study *"
                        value={edu.field}
                        onChangeText={(value) => updateEducation(edu.id, 'field', value)}
                        placeholder="Computer Science"
                    />
                    <View style={styles.row}>
                        <View style={styles.halfWidth}>
                            <FormInput
                                label="Start Date"
                                value={edu.startDate}
                                onChangeText={(value) => updateEducation(edu.id, 'startDate', value)}
                                placeholder="2018-08"
                            />
                        </View>
                        <View style={styles.halfWidth}>
                            <FormInput
                                label="End Date"
                                value={edu.endDate}
                                onChangeText={(value) => updateEducation(edu.id, 'endDate', value)}
                                placeholder="2022-05"
                            />
                        </View>
                    </View>
                    <FormInput
                        label="GPA"
                        value={edu.gpa || ''}
                        onChangeText={(value) => updateEducation(edu.id, 'gpa', value)}
                        placeholder="3.8/4.0"
                    />
                </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addEducation}>
                <Text style={styles.addButtonText}>+ Add Education</Text>
            </TouchableOpacity>
        </View>
    );
}

// Experience Form Component
function ExperienceForm({ resume, updateResume }: any) {
    const [experience, setExperience] = useState<Experience[]>(resume.experience);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setExperience(resume.experience);
    }, [resume.experience]);

    const addExperience = () => {
        const newExp: Experience = {
            id: `exp_${Date.now()}`,
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            responsibilities: [''],
        };
        const updated = [...experience, newExp];
        setExperience(updated);
        updateResume(resume.id, { experience: updated });
    };

    const removeExperience = (id: string) => {
        const updated = experience.filter((e) => e.id !== id);
        setExperience(updated);
        updateResume(resume.id, { experience: updated });
    };

    const updateExperience = (id: string, field: string, value: any) => {
        const updated = experience.map((e) =>
            e.id === id ? { ...e, [field]: value } : e
        );
        setExperience(updated);
        updateResume(resume.id, { experience: updated });
    };

    const addResponsibility = (id: string) => {
        const updated = experience.map((e) =>
            e.id === id ? { ...e, responsibilities: [...e.responsibilities, ''] } : e
        );
        setExperience(updated);
        updateResume(resume.id, { experience: updated });
    };

    const updateResponsibility = (expId: string, index: number, value: string) => {
        const updated = experience.map((e) => {
            if (e.id === expId) {
                const newResp = [...e.responsibilities];
                newResp[index] = value;
                return { ...e, responsibilities: newResp };
            }
            return e;
        });
        setExperience(updated);
        updateResume(resume.id, { experience: updated });
    };

    return (
        <View style={styles.formSection}>
            {experience.map((exp, index) => (
                <View key={exp.id} style={styles.arrayItem}>
                    <View style={styles.arrayItemHeader}>
                        <Text style={styles.arrayItemTitle}>Experience {index + 1}</Text>
                        <TouchableOpacity onPress={() => removeExperience(exp.id)}>
                            <Text style={styles.removeButton}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                    <FormInput
                        label="Position *"
                        value={exp.position}
                        onChangeText={(value) => updateExperience(exp.id, 'position', value)}
                        placeholder="Software Engineer"
                    />
                    <FormInput
                        label="Company *"
                        value={exp.company}
                        onChangeText={(value) => updateExperience(exp.id, 'company', value)}
                        placeholder="Tech Company Inc."
                    />
                    <FormInput
                        label="Location"
                        value={exp.location}
                        onChangeText={(value) => updateExperience(exp.id, 'location', value)}
                        placeholder="San Francisco, CA"
                    />
                    <View style={styles.row}>
                        <View style={styles.halfWidth}>
                            <FormInput
                                label="Start Date"
                                value={exp.startDate}
                                onChangeText={(value) => updateExperience(exp.id, 'startDate', value)}
                                placeholder="2020-01"
                            />
                        </View>
                        <View style={styles.halfWidth}>
                            <FormInput
                                label="End Date"
                                value={exp.endDate}
                                onChangeText={(value) => updateExperience(exp.id, 'endDate', value)}
                                placeholder="2023-12"
                                editable={!exp.current}
                            />
                        </View>
                    </View>
                    <Text style={styles.label}>Responsibilities</Text>
                    {exp.responsibilities.map((resp, respIndex) => (
                        <FormInput
                            key={respIndex}
                            label={`Responsibility ${respIndex + 1}`}
                            value={resp}
                            onChangeText={(value) => updateResponsibility(exp.id, respIndex, value)}
                            placeholder="Describe your responsibility..."
                            multiline
                        />
                    ))}
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => addResponsibility(exp.id)}
                    >
                        <Text style={styles.addButtonText}>+ Add Responsibility</Text>
                    </TouchableOpacity>
                </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addExperience}>
                <Text style={styles.addButtonText}>+ Add Experience</Text>
            </TouchableOpacity>
        </View>
    );
}

// Projects Form Component
function ProjectsForm({ resume, updateResume }: any) {
    const [projects, setProjects] = useState<Project[]>(resume.projects);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setProjects(resume.projects);
    }, [resume.projects]);

    const addProject = () => {
        const newProj: Project = {
            id: `proj_${Date.now()}`,
            title: '',
            description: '',
            technologies: [],
        };
        const updated = [...projects, newProj];
        setProjects(updated);
        updateResume(resume.id, { projects: updated });
    };

    const removeProject = (id: string) => {
        const updated = projects.filter((p) => p.id !== id);
        setProjects(updated);
        updateResume(resume.id, { projects: updated });
    };

    const updateProject = (id: string, field: string, value: any) => {
        const updated = projects.map((p) =>
            p.id === id ? { ...p, [field]: value } : p
        );
        setProjects(updated);
        updateResume(resume.id, { projects: updated });
    };

    return (
        <View style={styles.formSection}>
            {projects.map((proj, index) => (
                <View key={proj.id} style={styles.arrayItem}>
                    <View style={styles.arrayItemHeader}>
                        <Text style={styles.arrayItemTitle}>Project {index + 1}</Text>
                        <TouchableOpacity onPress={() => removeProject(proj.id)}>
                            <Text style={styles.removeButton}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                    <FormInput
                        label="Project Title *"
                        value={proj.title}
                        onChangeText={(value) => updateProject(proj.id, 'title', value)}
                        placeholder="E-commerce Platform"
                    />
                    <FormInput
                        label="Description *"
                        value={proj.description}
                        onChangeText={(value) => updateProject(proj.id, 'description', value)}
                        placeholder="Describe the project..."
                        multiline
                        numberOfLines={3}
                    />
                    <FormInput
                        label="Technologies (comma-separated)"
                        value={proj.technologies.join(', ')}
                        onChangeText={(value) =>
                            updateProject(proj.id, 'technologies', value.split(',').map((t) => t.trim()))
                        }
                        placeholder="React, Node.js, MongoDB"
                    />
                    <FormInput
                        label="Project Link"
                        value={proj.link || ''}
                        onChangeText={(value) => updateProject(proj.id, 'link', value)}
                        placeholder="github.com/username/project"
                    />
                </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addProject}>
                <Text style={styles.addButtonText}>+ Add Project</Text>
            </TouchableOpacity>
        </View>
    );
}

// Skills Form Component
function SkillsForm({ resume, updateResume }: any) {
    const [skills, setSkills] = useState<Skill[]>(resume.skills);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setSkills(resume.skills);
    }, [resume.skills]);

    const addSkillCategory = () => {
        const newSkill: Skill = {
            id: `skill_${Date.now()}`,
            category: '',
            items: [],
        };
        const updated = [...skills, newSkill];
        setSkills(updated);
        updateResume(resume.id, { skills: updated });
    };

    const removeSkillCategory = (id: string) => {
        const updated = skills.filter((s) => s.id !== id);
        setSkills(updated);
        updateResume(resume.id, { skills: updated });
    };

    const updateSkillCategory = (id: string, field: string, value: any) => {
        const updated = skills.map((s) =>
            s.id === id ? { ...s, [field]: value } : s
        );
        setSkills(updated);
        updateResume(resume.id, { skills: updated });
    };

    return (
        <View style={styles.formSection}>
            {skills.map((skill, index) => (
                <View key={skill.id} style={styles.arrayItem}>
                    <View style={styles.arrayItemHeader}>
                        <Text style={styles.arrayItemTitle}>Skill Category {index + 1}</Text>
                        <TouchableOpacity onPress={() => removeSkillCategory(skill.id)}>
                            <Text style={styles.removeButton}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                    <FormInput
                        label="Category *"
                        value={skill.category}
                        onChangeText={(value) => updateSkillCategory(skill.id, 'category', value)}
                        placeholder="Programming Languages"
                    />
                    <FormInput
                        label="Skills (comma-separated) *"
                        value={skill.items.join(', ')}
                        onChangeText={(value) =>
                            updateSkillCategory(skill.id, 'items', value.split(',').map((t) => t.trim()))
                        }
                        placeholder="JavaScript, Python, Java"
                        multiline
                    />
                </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addSkillCategory}>
                <Text style={styles.addButtonText}>+ Add Skill Category</Text>
            </TouchableOpacity>
        </View>
    );
}

// Certifications Form Component
function CertificationsForm({ resume, updateResume }: any) {
    const [certifications, setCertifications] = useState<Certification[]>(resume.certifications);

    // Sync with resume data when component mounts or resume changes
    useEffect(() => {
        setCertifications(resume.certifications);
    }, [resume.certifications]);

    const addCertification = () => {
        const newCert: Certification = {
            id: `cert_${Date.now()}`,
            name: '',
            issuer: '',
            date: '',
        };
        const updated = [...certifications, newCert];
        setCertifications(updated);
        updateResume(resume.id, { certifications: updated });
    };

    const removeCertification = (id: string) => {
        const updated = certifications.filter((c) => c.id !== id);
        setCertifications(updated);
        updateResume(resume.id, { certifications: updated });
    };

    const updateCertification = (id: string, field: string, value: string) => {
        const updated = certifications.map((c) =>
            c.id === id ? { ...c, [field]: value } : c
        );
        setCertifications(updated);
        updateResume(resume.id, { certifications: updated });
    };

    return (
        <View style={styles.formSection}>
            {certifications.length === 0 ? (
                <Text style={styles.emptyText}>No certifications added yet. Click below to add one.</Text>
            ) : (
                certifications.map((cert, index) => (
                    <View key={cert.id} style={styles.arrayItem}>
                        <View style={styles.arrayItemHeader}>
                            <Text style={styles.arrayItemTitle}>Certification {index + 1}</Text>
                            <TouchableOpacity onPress={() => removeCertification(cert.id)}>
                                <Text style={styles.removeButton}>Remove</Text>
                            </TouchableOpacity>
                        </View>
                        <FormInput
                            label="Certification Name *"
                            value={cert.name}
                            onChangeText={(value) => updateCertification(cert.id, 'name', value)}
                            placeholder="AWS Certified Solutions Architect"
                        />
                        <FormInput
                            label="Issuer *"
                            value={cert.issuer}
                            onChangeText={(value) => updateCertification(cert.id, 'issuer', value)}
                            placeholder="Amazon Web Services"
                        />
                        <FormInput
                            label="Date Obtained"
                            value={cert.date}
                            onChangeText={(value) => updateCertification(cert.id, 'date', value)}
                            placeholder="2023-06"
                        />
                        <FormInput
                            label="Credential ID"
                            value={cert.credentialId || ''}
                            onChangeText={(value) => updateCertification(cert.id, 'credentialId', value)}
                            placeholder="ABC123XYZ"
                        />
                    </View>
                ))
            )}
            <TouchableOpacity style={styles.addButton} onPress={addCertification}>
                <Text style={styles.addButtonText}>+ Add Certification</Text>
            </TouchableOpacity>
        </View>
    );
}

// Reusable Form Input Component
interface FormInputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    multiline?: boolean;
    numberOfLines?: number;
    keyboardType?: any;
    editable?: boolean;
}

function FormInput({
    label,
    value,
    onChangeText,
    placeholder,
    multiline = false,
    numberOfLines = 1,
    keyboardType = 'default',
    editable = true,
}: FormInputProps) {
    return (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, multiline && styles.inputMultiline]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={AppColors.textSecondary}
                multiline={multiline}
                numberOfLines={numberOfLines}
                keyboardType={keyboardType}
                editable={editable}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.background,
    },
    header: {
        padding: AppSpacing.lg,
        backgroundColor: AppColors.surface,
        borderBottomWidth: 1,
        borderBottomColor: AppColors.border,
    },
    title: {
        ...AppTypography.h2,
        color: AppColors.text,
        marginBottom: AppSpacing.md,
    },
    progressBar: {
        flexDirection: 'row',
        gap: AppSpacing.xs,
        marginBottom: AppSpacing.md,
    },
    progressDot: {
        flex: 1,
        height: 4,
        backgroundColor: AppColors.border,
        borderRadius: 2,
    },
    progressDotActive: {
        backgroundColor: AppColors.primary,
    },
    stepTitle: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
    },
    formContainer: {
        flex: 1,
        padding: AppSpacing.lg,
    },
    formSection: {
        gap: AppSpacing.md,
    },
    inputContainer: {
        marginBottom: AppSpacing.sm,
    },
    label: {
        ...AppTypography.bodySmall,
        fontWeight: '600',
        color: AppColors.text,
        marginBottom: AppSpacing.xs,
    },
    input: {
        ...AppTypography.body,
        borderWidth: 1,
        borderColor: AppColors.border,
        borderRadius: 8,
        padding: AppSpacing.md,
        backgroundColor: '#fff',
        color: AppColors.text,
    },
    inputMultiline: {
        minHeight: 80,
        textAlignVertical: 'top',
    },
    arrayItem: {
        backgroundColor: AppColors.surface,
        padding: AppSpacing.md,
        borderRadius: 12,
        marginBottom: AppSpacing.md,
        borderWidth: 1,
        borderColor: AppColors.border,
    },
    arrayItemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: AppSpacing.md,
    },
    arrayItemTitle: {
        ...AppTypography.h3,
        color: AppColors.text,
    },
    removeButton: {
        ...AppTypography.bodySmall,
        color: AppColors.error,
        fontWeight: '600',
    },
    addButton: {
        backgroundColor: AppColors.surface,
        padding: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: AppColors.primary,
        borderStyle: 'dashed',
    },
    addButtonText: {
        ...AppTypography.body,
        color: AppColors.primary,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        gap: AppSpacing.md,
    },
    halfWidth: {
        flex: 1,
    },
    emptyText: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        textAlign: 'center',
        marginVertical: AppSpacing.lg,
    },
    photoSection: {
        marginBottom: AppSpacing.lg,
    },
    photoHint: {
        ...AppTypography.bodySmall,
        color: AppColors.textSecondary,
        marginBottom: AppSpacing.md,
        fontStyle: 'italic',
    },
    photoPreviewContainer: {
        alignItems: 'center',
        gap: AppSpacing.md,
    },
    photoPreview: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: AppColors.primary,
    },
    removePhotoButton: {
        paddingVertical: AppSpacing.sm,
        paddingHorizontal: AppSpacing.md,
        borderRadius: 6,
        backgroundColor: AppColors.surface,
        borderWidth: 1,
        borderColor: AppColors.error,
    },
    removePhotoText: {
        ...AppTypography.bodySmall,
        color: AppColors.error,
        fontWeight: '600',
    },
    uploadPhotoButton: {
        backgroundColor: AppColors.surface,
        padding: AppSpacing.lg,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: AppColors.border,
        borderStyle: 'dashed',
    },
    uploadPhotoIcon: {
        fontSize: 48,
        marginBottom: AppSpacing.sm,
    },
    uploadPhotoText: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        padding: AppSpacing.lg,
        gap: AppSpacing.md,
        backgroundColor: AppColors.surface,
        borderTopWidth: 1,
        borderTopColor: AppColors.border,
    },
    backButton: {
        flex: 1,
        paddingVertical: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: AppColors.surface,
        borderWidth: 1,
        borderColor: AppColors.border,
    },
    backButtonText: {
        ...AppTypography.body,
        color: AppColors.text,
        fontWeight: '600',
    },
    nextButton: {
        flex: 2,
        paddingVertical: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: AppColors.primary,
    },
    nextButtonText: {
        ...AppTypography.body,
        color: '#fff',
        fontWeight: '600',
    },
});
