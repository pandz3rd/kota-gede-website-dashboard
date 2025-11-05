import {
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  User as FirebaseUser
} from 'firebase/auth';
import { auth, isFirebaseReady } from '../lib/firebase';
import { LoginCredentials, User } from '../types/auth';

class AuthService {
  async authenticateUser(credentials: LoginCredentials): Promise<User | null> {
    if (!isFirebaseReady || !auth) {
      throw new Error('Firebase Authentication is not configured');
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );

      return {
        id: userCredential.user.uid,
        email: userCredential.user.email || ''
      };
    } catch (error: any) {
      console.error('Error authenticating user:', error);

      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        throw new Error('Email atau password salah');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Format email tidak valid');
      } else if (error.code === 'auth/too-many-requests') {
        throw new Error('Terlalu banyak percobaan. Coba lagi nanti');
      }

      throw new Error('Authentication failed');
    }
  }

  async changePassword(email: string, currentPassword: string, newPassword: string): Promise<boolean> {
    if (!isFirebaseReady || !auth) {
      throw new Error('Firebase Authentication is not configured');
    }

    const user = auth.currentUser;

    if (!user) {
      throw new Error('User not authenticated');
    }

    try {
      const credential = EmailAuthProvider.credential(email, currentPassword);
      await reauthenticateWithCredential(user, credential);

      await updatePassword(user, newPassword);

      return true;
    } catch (error: any) {
      console.error('Error changing password:', error);

      if (error.code === 'auth/wrong-password') {
        throw new Error('Current password is incorrect');
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password terlalu lemah. Gunakan minimal 6 karakter');
      }

      throw new Error('Failed to change password');
    }
  }

  async logout(): Promise<void> {
    if (!isFirebaseReady || !auth) {
      throw new Error('Firebase Authentication is not configured');
    }

    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error logging out:', error);
      throw new Error('Logout failed');
    }
  }

  getCurrentUser(): FirebaseUser | null {
    if (!auth) return null;
    return auth.currentUser;
  }

  async getIdToken(): Promise<string | null> {
    if (!auth || !auth.currentUser) {
      return null;
    }

    try {
      return await auth.currentUser.getIdToken();
    } catch (error) {
      console.error('Error getting ID token:', error);
      return null;
    }
  }
}

export const authService = new AuthService();