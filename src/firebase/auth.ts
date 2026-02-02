import { onAuthStateChanged, signInAnonymously, User } from 'firebase/auth';
import { auth } from './firebase';

/**
 * Sign in anonymously
 * This creates a temporary user account that persists across app sessions
 */
export const signInAnonymous = async (): Promise<User> => {
    try {
        const result = await signInAnonymously(auth);
        console.log('Anonymous sign-in successful:', result.user.uid);
        return result.user;
    } catch (error) {
        console.error('Anonymous sign-in failed:', error);
        throw error;
    }
};

/**
 * Listen to auth state changes
 * @param callback Function to call when auth state changes
 * @returns Unsubscribe function
 */
export const onAuthChange = (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
};

/**
 * Get the currently signed-in user
 * @returns Current user or null
 */
export const getCurrentUser = (): User | null => {
    return auth.currentUser;
};

/**
 * Get current user ID
 * @returns User ID or null
 */
export const getCurrentUserId = (): string | null => {
    return auth.currentUser?.uid || null;
};
