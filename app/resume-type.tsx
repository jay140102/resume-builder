import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useResumeStore } from '../store/resumeStore';
import { ResumeType } from '../types/resume';

export default function ResumeTypeScreen() {
    const router = useRouter();
    const createResume = useResumeStore((state) => state.createResume);

    const handleSelectType = (type: ResumeType) => {
        const resumeId = createResume(type);
        router.push('/editor');
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>Choose Resume Type</Text>
                <Text style={styles.subtitle}>Select the option that best describes you</Text>
            </View>

            <View style={styles.optionsContainer}>
                <TouchableOpacity
                    style={styles.optionCard}
                    onPress={() => handleSelectType('fresher')}
                    activeOpacity={0.7}
                >
                    <View style={styles.optionHeader}>
                        <Text style={styles.optionIcon}>🎓</Text>
                        <Text style={styles.optionTitle}>Fresher</Text>
                    </View>
                    <Text style={styles.optionDescription}>
                        Fresh graduate or entry-level professional with limited work experience
                    </Text>
                    <View style={styles.optionFeatures}>
                        <Text style={styles.featureText}>• Education-focused</Text>
                        <Text style={styles.featureText}>• Projects & internships</Text>
                        <Text style={styles.featureText}>• Skills & certifications</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.optionCard}
                    onPress={() => handleSelectType('experienced')}
                    activeOpacity={0.7}
                >
                    <View style={styles.optionHeader}>
                        <Text style={styles.optionIcon}>💼</Text>
                        <Text style={styles.optionTitle}>Experienced</Text>
                    </View>
                    <Text style={styles.optionDescription}>
                        Professional with work experience looking to advance career
                    </Text>
                    <View style={styles.optionFeatures}>
                        <Text style={styles.featureText}>• Work experience focused</Text>
                        <Text style={styles.featureText}>• Professional achievements</Text>
                        <Text style={styles.featureText}>• Career progression</Text>
                    </View>
                </TouchableOpacity>
            </View>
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
        textAlign: 'center',
    },
    subtitle: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        textAlign: 'center',
    },
    optionsContainer: {
        gap: AppSpacing.lg,
    },
    optionCard: {
        backgroundColor: AppColors.surface,
        borderRadius: 16,
        padding: AppSpacing.lg,
        borderWidth: 2,
        borderColor: AppColors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    optionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: AppSpacing.md,
    },
    optionIcon: {
        fontSize: 32,
        marginRight: AppSpacing.md,
    },
    optionTitle: {
        ...AppTypography.h2,
        color: AppColors.text,
    },
    optionDescription: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        marginBottom: AppSpacing.md,
        lineHeight: 22,
    },
    optionFeatures: {
        gap: AppSpacing.xs,
    },
    featureText: {
        ...AppTypography.bodySmall,
        color: AppColors.text,
    },
});
