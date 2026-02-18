
import { User, UserProgress } from './types';

/**
 * MongoDB Credential Reference: 
 * mongodb+srv://showkat2016tanvir_db_user:zUDkm6IS3BExxE1m@cluster0.155zn3t.mongodb.net/
 * Note: For production, this should be handled via a secure Backend/API.
 */

const USERS_KEY = 'ramadan_app_users';
const PROGRESS_PREFIX = 'ramadan_user_data_';

export const dbService = {
  // Authentication: Register a new user
  async signup(name: string, email: string, password: string): Promise<User> {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (users.find((u: any) => u.email === email)) {
      throw new Error('এই ইমেইল দিয়ে ইতিপূর্বে অ্যাকাউন্ট খোলা হয়েছে।');
    }
    
    const newUser: User & { password: string } = {
      id: btoa(email),
      name,
      email,
      password
    };
    
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  // Authentication: Login existing user
  async login(email: string, password: string): Promise<User> {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  // Get progress for a specific user
  async getProgress(userId: string): Promise<UserProgress> {
    const data = localStorage.getItem(`${PROGRESS_PREFIX}${userId}`);
    return data ? JSON.parse(data) : {};
  },

  // Save progress for a specific user
  async saveProgress(userId: string, progress: UserProgress): Promise<void> {
    localStorage.setItem(`${PROGRESS_PREFIX}${userId}`, JSON.stringify(progress));
  }
};
