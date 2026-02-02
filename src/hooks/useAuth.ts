import { User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { onAuthChange, signInAnonymous } from '../firebase/auth';

interface AuthState {
    user: User | null;
    uid: string | null;
    loading: boolean;
    error: Error | null;
}

/**
 * Custom hook for Firebase authentication
 * Automatically signs in anonymously if no user is present
 * @returns Authentication state with user, uid, loading, and error
 */
export const useAuth = (): AuthState => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthChange(async (authUser) => {
            try {
                if (!authUser) {
                    // Auto sign-in anonymously if no user
                    console.log('No user found, signing in anonymously...');
                    const newUser = await signInAnonymous();
                    setUser(newUser);
                } else {
                    setUser(authUser);
                }
                setError(null);
            } catch (err) {
                console.error('Auth error:', err);
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, []);

    return {
        user,
        uid: user?.uid || null,
        loading,
        error,
    };
};
