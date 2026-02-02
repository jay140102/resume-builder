import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useResumeStore } from '../store/resumeStore';
import { TemplateType } from '../types/resume';

const TEMPLATES: Array<{
    id: TemplateType;
    name: string;
    description: string;
    preview: string;
}> = [
        {
            id: 'minimal-ats',
            name: 'Minimal ATS',
            description: 'Clean, simple format optimized for ATS parsing',
            preview: '📄',
        },
        {
            id: 'professional',
            name: 'Professional',
            description: 'Balanced design with clear sections',
            preview: '📋',
        },
        {
            id: 'fresher-clean',
            name: 'Fresher Clean',
            description: 'Perfect for fresh graduates and entry-level',
            preview: '📝',
        },
        {
            id: 'black-white-minimal',
            name: 'Black & White Minimal',
            description: 'Modern design with dark sidebar and clean layout',
            preview: '🎨',
        },
    ];

export default function TemplateSelectionScreen() {
    const router = useRouter();
    const { getCurrentResume, selectTemplate } = useResumeStore();
    const resume = getCurrentResume();

    if (!resume) {
        router.replace('/resume-type');
        return null;
    }

    const handleSelectTemplate = (templateId: TemplateType) => {
        selectTemplate(templateId);
        router.push('/preview');
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>Choose Template</Text>
                <Text style={styles.subtitle}>Select a template for your resume</Text>
            </View>

            <View style={styles.templatesContainer}>
                {TEMPLATES.map((template) => (
                    <TouchableOpacity
                        key={template.id}
                        style={[
                            styles.templateCard,
                            resume.selectedTemplate === template.id && styles.templateCardSelected,
                        ]}
                        onPress={() => handleSelectTemplate(template.id)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.templatePreview}>
                            <Text style={styles.templateIcon}>{template.preview}</Text>
                        </View>
                        <View style={styles.templateInfo}>
                            <Text style={styles.templateName}>{template.name}</Text>
                            <Text style={styles.templateDescription}>{template.description}</Text>
                        </View>
                        {resume.selectedTemplate === template.id && (
                            <View style={styles.selectedBadge}>
                                <Text style={styles.selectedBadgeText}>✓ Selected</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={styles.continueButton}
                onPress={() => router.push('/preview')}
            >
                <Text style={styles.continueButtonText}>Continue to Preview</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.background,
    },
    contentContainer: {
        padding: AppSpacing.lg,
    },
    header: {
        marginBottom: AppSpacing.xl,
        alignItems: 'center',
    },
    title: {
        ...AppTypography.h1,
        color: AppColors.text,
        marginBottom: AppSpacing.sm,
    },
    subtitle: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        textAlign: 'center',
    },
    templatesContainer: {
        gap: AppSpacing.md,
        marginBottom: AppSpacing.xl,
    },
    templateCard: {
        backgroundColor: AppColors.surface,
        borderRadius: 12,
        padding: AppSpacing.lg,
        borderWidth: 2,
        borderColor: AppColors.border,
        flexDirection: 'row',
        alignItems: 'center',
    },
    templateCardSelected: {
        borderColor: AppColors.primary,
        backgroundColor: '#f0f7ff',
    },
    templatePreview: {
        width: 60,
        height: 80,
        backgroundColor: '#fff',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: AppSpacing.md,
        borderWidth: 1,
        borderColor: AppColors.border,
    },
    templateIcon: {
        fontSize: 32,
    },
    templateInfo: {
        flex: 1,
    },
    templateName: {
        ...AppTypography.h3,
        color: AppColors.text,
        marginBottom: AppSpacing.xs,
    },
    templateDescription: {
        ...AppTypography.bodySmall,
        color: AppColors.textSecondary,
    },
    selectedBadge: {
        backgroundColor: AppColors.primary,
        paddingHorizontal: AppSpacing.md,
        paddingVertical: AppSpacing.xs,
        borderRadius: 20,
    },
    selectedBadgeText: {
        ...AppTypography.caption,
        color: '#fff',
        fontWeight: '600',
    },
    continueButton: {
        backgroundColor: AppColors.primary,
        paddingVertical: AppSpacing.md,
        borderRadius: 12,
        alignItems: 'center',
    },
    continueButtonText: {
        ...AppTypography.h3,
        color: '#fff',
        fontWeight: '600',
    },
});
