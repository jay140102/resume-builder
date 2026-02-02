import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppColors, AppSpacing, AppTypography } from '../constants/appTheme';
import { useAppStore } from '../store/appStore';
import { useResumeStore } from '../store/resumeStore';
import { generateAndSharePDF } from '../utils/pdfGenerator';

export default function PaywallScreen() {
    const router = useRouter();
    const { getCurrentResume } = useResumeStore();
    const { unlockPremium } = useAppStore();
    const resume = getCurrentResume();
    const [isProcessing, setIsProcessing] = useState(false);

    if (!resume) {
        router.replace('/resume-type');
        return null;
    }

    const handlePurchase = async (type: 'lifetime' | 'yearly') => {
        setIsProcessing(true);

        // Simulate purchase process (mock)
        setTimeout(async () => {
            try {
                // Mock successful purchase
                unlockPremium(type);

                Alert.alert(
                    'Purchase Successful!',
                    'You now have access to premium features.',
                    [
                        {
                            text: 'Export Resume',
                            onPress: async () => {
                                try {
                                    await generateAndSharePDF({
                                        resume,
                                        isPremium: true,
                                    });
                                    router.back();
                                } catch (error) {
                                    Alert.alert('Error', 'Failed to export resume.');
                                }
                            },
                        },
                    ]
                );
            } catch (error) {
                Alert.alert('Error', 'Purchase failed. Please try again.');
            } finally {
                setIsProcessing(false);
            }
        }, 1500);
    };

    const handleExportWithWatermark = async () => {
        setIsProcessing(true);
        try {
            await generateAndSharePDF({
                resume,
                isPremium: false,
            });
            Alert.alert('Success', 'Resume exported with watermark!');
            router.back();
        } catch (error) {
            Alert.alert('Error', 'Failed to export resume.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>Unlock Premium</Text>
                <Text style={styles.subtitle}>Get the most out of Resume Builder</Text>
            </View>

            <View style={styles.featuresContainer}>
                <Text style={styles.featuresTitle}>Premium Features</Text>
                <FeatureItem icon="✓" text="Remove watermark from PDFs" />
                <FeatureItem icon="✓" text="Access to all templates" />
                <FeatureItem icon="✓" text="Unlimited exports" />
                <FeatureItem icon="✓" text="Priority support" />
                <FeatureItem icon="✓" text="Future updates included" />
            </View>

            <View style={styles.pricingContainer}>
                <TouchableOpacity
                    style={styles.pricingCard}
                    onPress={() => handlePurchase('lifetime')}
                    disabled={isProcessing}
                >
                    <View style={styles.recommendedBadge}>
                        <Text style={styles.recommendedText}>BEST VALUE</Text>
                    </View>
                    <Text style={styles.pricingTitle}>Lifetime Access</Text>
                    <Text style={styles.pricingPrice}>$9.99</Text>
                    <Text style={styles.pricingDescription}>One-time payment</Text>
                    <Text style={styles.pricingDescription}>Lifetime access to all features</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.pricingCard, styles.pricingCardSecondary]}
                    onPress={() => handlePurchase('yearly')}
                    disabled={isProcessing}
                >
                    <Text style={styles.pricingTitle}>Yearly Subscription</Text>
                    <Text style={styles.pricingPrice}>$4.99/year</Text>
                    <Text style={styles.pricingDescription}>Annual subscription</Text>
                    <Text style={styles.pricingDescription}>Cancel anytime</Text>
                </TouchableOpacity>
            </View>

            {isProcessing && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={AppColors.primary} />
                    <Text style={styles.loadingText}>Processing...</Text>
                </View>
            )}

            <TouchableOpacity
                style={styles.freeExportButton}
                onPress={handleExportWithWatermark}
                disabled={isProcessing}
            >
                <Text style={styles.freeExportButtonText}>Export with Watermark (Free)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
                <Text style={styles.closeButtonText}>Maybe Later</Text>
            </TouchableOpacity>
        </ScrollView>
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
    },
    contentContainer: {
        padding: AppSpacing.lg,
    },
    header: {
        alignItems: 'center',
        marginBottom: AppSpacing.xl,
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
    featuresContainer: {
        backgroundColor: AppColors.surface,
        padding: AppSpacing.lg,
        borderRadius: 12,
        marginBottom: AppSpacing.xl,
    },
    featuresTitle: {
        ...AppTypography.h3,
        color: AppColors.text,
        marginBottom: AppSpacing.md,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: AppSpacing.sm,
    },
    featureIcon: {
        fontSize: 20,
        marginRight: AppSpacing.md,
        color: AppColors.success,
    },
    featureText: {
        ...AppTypography.body,
        color: AppColors.text,
    },
    pricingContainer: {
        gap: AppSpacing.md,
        marginBottom: AppSpacing.xl,
    },
    pricingCard: {
        backgroundColor: AppColors.primary,
        padding: AppSpacing.lg,
        borderRadius: 12,
        alignItems: 'center',
        position: 'relative',
    },
    pricingCardSecondary: {
        backgroundColor: AppColors.secondary,
    },
    recommendedBadge: {
        position: 'absolute',
        top: -10,
        backgroundColor: AppColors.warning,
        paddingHorizontal: AppSpacing.md,
        paddingVertical: AppSpacing.xs,
        borderRadius: 20,
    },
    recommendedText: {
        ...AppTypography.caption,
        color: '#fff',
        fontWeight: '700',
    },
    pricingTitle: {
        ...AppTypography.h3,
        color: '#fff',
        marginBottom: AppSpacing.sm,
        marginTop: AppSpacing.sm,
    },
    pricingPrice: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
        marginBottom: AppSpacing.xs,
    },
    pricingDescription: {
        ...AppTypography.bodySmall,
        color: '#fff',
        opacity: 0.9,
    },
    loadingContainer: {
        alignItems: 'center',
        marginVertical: AppSpacing.lg,
    },
    loadingText: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
        marginTop: AppSpacing.sm,
    },
    freeExportButton: {
        backgroundColor: AppColors.surface,
        paddingVertical: AppSpacing.md,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: AppColors.border,
        marginBottom: AppSpacing.md,
    },
    freeExportButtonText: {
        ...AppTypography.body,
        color: AppColors.text,
        fontWeight: '600',
    },
    closeButton: {
        paddingVertical: AppSpacing.md,
        alignItems: 'center',
    },
    closeButtonText: {
        ...AppTypography.body,
        color: AppColors.textSecondary,
    },
});
