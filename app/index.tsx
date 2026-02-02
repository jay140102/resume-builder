import { Redirect } from 'expo-router';
import { useAppStore } from '../store/appStore';

export default function Index() {
    const hasCompletedOnboarding = useAppStore((state) => state.hasCompletedOnboarding);

    // Redirect based on onboarding status
    if (!hasCompletedOnboarding) {
        return <Redirect href="/onboarding" />;
    }

    return <Redirect href="/resume-type" />;
}
