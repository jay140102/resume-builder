import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useAppStore } from '../store/appStore';

export default function OnboardingScreen() {
    const router = useRouter();
    const completeOnboarding = useAppStore((state) => state.completeOnboarding);

    const handleGetStarted = () => {
        completeOnboarding();
        router.push('/resume-type');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Resume Builder</Text>
                <Text style={styles.subtitle}>Create ATS-Friendly Resumes in Minutes</Text>

                <View style={styles.featuresContainer}>
                    <FeatureItem
                        icon="✓"
                        text="ATS-Optimized Templates"
                    />
                    <FeatureItem
                        icon="✓"
                        text="Professional Formatting"
                    />
                    <FeatureItem
                        icon="✓"
                        text="Export as PDF"
                    />
                    <FeatureItem
                        icon="✓"
                        text="Offline-First & Free"
                    />
                </View>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={handleGetStarted}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>Create Resume</Text>
            </TouchableOpacity>
        </View>
    );
}

interface FeatureItemProps {
    icon: string;
    text: string;
}

function FeatureItem({ icon, text }: FeatureItemProps) {
    return (
        <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <Text style={styles.featureText}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.background,
        padding: AppSpacing.lg,
        justifyContent: 'space-between',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        ...AppTypography.h1,
        color: AppColors.primary,
        marginBottom: AppSpacing.sm,
        textAlign: 'center',
    },
    subtitle: {
        ...AppTypography.h3,
        color: AppColors.textSecondary,
        marginBottom: AppSpacing.xxl,
        textAlign: 'center',
    },
    featuresContainer: {
        width: '100%',
        maxWidth: 400,
        gap: AppSpacing.md,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: AppColors.surface,
        padding: AppSpacing.md,
        borderRadius: 12,
    },
    featureIcon: {
        fontSize: 24,
        marginRight: AppSpacing.md,
        color: AppColors.success,
    },
    featureText: {
        ...AppTypography.body,
        color: AppColors.text,
        flex: 1,
    },
    button: {
        backgroundColor: AppColors.primary,
        paddingVertical: AppSpacing.md,
        paddingHorizontal: AppSpacing.xl,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        ...AppTypography.h3,
        color: '#fff',
        fontWeight: '600',
    },
});
