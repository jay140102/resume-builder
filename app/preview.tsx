import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { WebView } from 'react-native-webview';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useAppStore } from '../store/appStore';
import { useResumeStore } from '../store/resumeStore';
import { getTemplateHTML } from '../templates';
import { generateAndSharePDF } from '../utils/pdfGenerator';

export default function PreviewScreen() {
    const router = useRouter();
    const { getCurrentResume } = useResumeStore();
    const { premiumStatus, setShowPaywall } = useAppStore();
    const resume = getCurrentResume();
    const [isGenerating, setIsGenerating] = useState(false);

    if (!resume) {
        router.replace('/resume-type');
        return null;
    }

    const handleExportPDF = async () => {
        if (!premiumStatus.isPremium) {
            // Show paywall for free users
            router.push('/paywall');
            return;
        }

        // Generate PDF for premium users
        setIsGenerating(true);
        try {
            await generateAndSharePDF({
                resume,
                isPremium: premiumStatus.isPremium,
            });
            Alert.alert('Success', 'Resume exported successfully!');
        } catch (error) {
            Alert.alert('Error', 'Failed to export resume. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleEdit = () => {
        router.back();
    };

    const htmlContent = getTemplateHTML(resume);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Resume Preview</Text>
                <Text style={styles.subtitle}>{resume.personalInfo.fullName}</Text>
            </View>

            <View style={styles.previewContainer}>
                <WebView
                    source={{ html: htmlContent }}
                    style={styles.webview}
                    scalesPageToFit={true}
                    showsVerticalScrollIndicator={false}
                />
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                    <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.exportButton}
                    onPress={handleExportPDF}
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.exportButtonText}>Export PDF</Text>
                    )}
                </TouchableOpacity>
            </View>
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
        marginBottom: AppSpacing.xs,
    },
    subtitle: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
    },
    previewContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: AppSpacing.md,
    },
    webview: {
        flex: 1,
        backgroundColor: '#fff',
    },
    footer: {
        flexDirection: 'row',
        padding: AppSpacing.lg,
        gap: AppSpacing.md,
        backgroundColor: AppColors.surface,
        borderTopWidth: 1,
        borderTopColor: AppColors.border,
    },
    editButton: {
        flex: 1,
        paddingVertical: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: AppColors.surface,
        borderWidth: 1,
        borderColor: AppColors.border,
    },
    editButtonText: {
        ...AppTypography.body,
        color: AppColors.text,
        fontWeight: '600',
    },
    exportButton: {
        flex: 2,
        paddingVertical: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: AppColors.primary,
    },
    exportButtonText: {
        ...AppTypography.body,
        color: '#fff',
        fontWeight: '600',
    },
});
