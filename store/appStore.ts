import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { PremiumStatus } from '../types/resume';

interface AppStore {
    hasCompletedOnboarding: boolean;
    premiumStatus: PremiumStatus;
    showPaywall: boolean;

    // Actions
    completeOnboarding: () => void;
    setPremiumStatus: (status: PremiumStatus) => void;
    setShowPaywall: (show: boolean) => void;
    unlockPremium: (type: 'lifetime' | 'yearly') => void;
}

export const useAppStore = create<AppStore>()(
    persist(
        (set) => ({
            hasCompletedOnboarding: false,
            premiumStatus: {
                isPremium: false,
            },
            showPaywall: false,

            completeOnboarding: () => {
                set({ hasCompletedOnboarding: true });
            },

            setPremiumStatus: (status: PremiumStatus) => {
                set({ premiumStatus: status });
            },

            setShowPaywall: (show: boolean) => {
                set({ showPaywall: show });
            },

            unlockPremium: (type: 'lifetime' | 'yearly') => {
                const now = new Date();
                const expiryDate = type === 'yearly'
                    ? new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()).toISOString()
                    : undefined;

                set({
                    premiumStatus: {
                        isPremium: true,
                        purchaseDate: now.toISOString(),
                        expiryDate,
                        type,
                    },
                    showPaywall: false,
                });
            },
        }),
        {
            name: 'app-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
