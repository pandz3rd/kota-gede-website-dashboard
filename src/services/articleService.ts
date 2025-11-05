import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where,
  // Timestamp 
} from 'firebase/firestore';
import { db, isFirebaseReady } from '../lib/firebase';
import { BodyComponent, ArticleFormData } from '../types/article';

// Mock data for development when Firebase is not configured
const mockArticles: FirestoreArticle[] = [
  {
    id: '1',
    title: 'Sample Article 1',
    slug: 'sample-article-1',
    excerpt: 'This is a sample excerpt for the first article demonstrating the new excerpt functionality.',
    imageContainer: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&w=400',
    publishedDate: '2024-01-15',
    isPublished: true,
    bodyComponents: [
      {
        id: 1,
        type: 'bodyText',
        value: 'This is a sample article content for demonstration purposes.'
      }
    ],
    relatedStories: ['1', '2'],
    createdAt: '2024-01-15T10:00:00.000Z',
    updatedAt: '2024-01-15T10:00:00.000Z',
    status: 'Published'
  },
  {
    id: '2',
    title: 'Draft Article Example',
    slug: 'draft-article-example',
    excerpt: 'This is an excerpt for a draft article that has not been published yet.',
    imageContainer: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400',
    publishedDate: '2024-01-14',
    isPublished: false,
    bodyComponents: [
      {
        id: 1,
        type: 'bodyText',
        value: 'This is a draft article that has not been published yet.'
      }
    ],
    relatedStories: [],
    createdAt: '2024-01-14T09:00:00.000Z',
    updatedAt: '2024-01-14T09:00:00.000Z',
    status: 'Draft'
  },
  {
    id: '3',
    title: 'Another Published Article',
    slug: 'another-published-article',
    excerpt: 'This is another published article excerpt that can be related to other articles.',
    imageContainer: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400',
    publishedDate: '2024-01-13',
    isPublished: true,
    bodyComponents: [
      {
        id: 1,
        type: 'bodyText',
        value: 'This is another published article that can be related to other articles.'
      }
    ],
    relatedStories: ['1'],
    createdAt: '2024-01-13T08:00:00.000Z',
    updatedAt: '2024-01-13T08:00:00.000Z',
    status: 'Published'
  }
];

let mockIdCounter = 3;

export interface FirestoreArticle {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  imageContainer: string;
  publishedDate: string;
  isPublished: boolean;
  bodyComponents: BodyComponent[];
  relatedStories: string[];
  createdAt: string;
  updatedAt: string;
  status: 'Draft' | 'Published';
}

class ArticleService {
  private collectionName = 'articles';

  async createArticle(articleData: {
    formData: ArticleFormData;
    bodyComponents: BodyComponent[];
    relatedStories: string[];
  }): Promise<FirestoreArticle> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const now = new Date().toISOString();
      const newArticle: FirestoreArticle = {
        id: mockIdCounter.toString(),
        title: articleData.formData.title,
        slug: articleData.formData.slug,
        excerpt: articleData.formData.excerpt,
        imageContainer: articleData.formData.imageContainer,
        publishedDate: articleData.formData.publishedDate,
        isPublished: articleData.formData.isPublished,
        bodyComponents: articleData.bodyComponents,
        relatedStories: articleData.relatedStories,
        createdAt: now,
        updatedAt: now,
        status: articleData.formData.isPublished ? 'Published' : 'Draft'
      };
      
      mockArticles.unshift(newArticle);
      mockIdCounter++;
      
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      return newArticle;
    }

    try {
      const now = new Date().toISOString();
      const newArticle: Omit<FirestoreArticle, 'id'> = {
        title: articleData.formData.title,
        slug: articleData.formData.slug,
        excerpt: articleData.formData.excerpt,
        imageContainer: articleData.formData.imageContainer,
        publishedDate: articleData.formData.publishedDate,
        isPublished: articleData.formData.isPublished,
        bodyComponents: articleData.bodyComponents,
        relatedStories: articleData.relatedStories,
        createdAt: now,
        updatedAt: now,
        status: articleData.formData.isPublished ? 'Published' : 'Draft'
      };

      const docRef = await addDoc(collection(db, this.collectionName), newArticle);
      
      return {
        id: docRef.id,
        ...newArticle
      };
    } catch (error) {
      console.error('Error creating article:', error);
      throw new Error('Failed to create article');
    }
  }

  async getAllArticles(): Promise<FirestoreArticle[]> {
    if (!isFirebaseReady || !db) {
      // Return mock data when Firebase is not ready
      console.log('Using mock data - Firebase not configured');
      await new Promise(resolve => setTimeout(resolve, 300)); // Reduced loading time
      return [...mockArticles];
    }

    try {
      const q = query(
        collection(db, this.collectionName),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as FirestoreArticle));
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw new Error('Failed to fetch articles');
    }
  }

  async getArticleById(id: string): Promise<FirestoreArticle | null> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockArticles.find(article => article.id === id) || null;
    }

    try {
      const docRef = doc(db, this.collectionName, id);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        return null;
      }

      return {
        id: docSnap.id,
        ...docSnap.data()
      } as FirestoreArticle;
    } catch (error) {
      console.error('Error fetching article:', error);
      throw new Error('Failed to fetch article');
    }
  }

  async updateArticle(id: string, updates: Partial<FirestoreArticle>): Promise<void> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const articleIndex = mockArticles.findIndex(article => article.id === id);
      if (articleIndex !== -1) {
        mockArticles[articleIndex] = {
          ...mockArticles[articleIndex],
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      await new Promise(resolve => setTimeout(resolve, 300));
      return;
    }

    try {
      const docRef = doc(db, this.collectionName, id);
      const updateData = {
        ...updates,
        updatedAt: new Date().toISOString()
      };

      await updateDoc(docRef, updateData);
    } catch (error) {
      console.error('Error updating article:', error);
      throw new Error('Failed to update article');
    }
  }

  async deleteArticle(id: string): Promise<void> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const articleIndex = mockArticles.findIndex(article => article.id === id);
      if (articleIndex !== -1) {
        mockArticles.splice(articleIndex, 1);
      }
      await new Promise(resolve => setTimeout(resolve, 300));
      return;
    }

    try {
      const docRef = doc(db, this.collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting article:', error);
      throw new Error('Failed to delete article');
    }
  }

  async getPublishedArticles(): Promise<FirestoreArticle[]> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockArticles.filter(article => article.isPublished);
    }

    try {
      const q = query(
        collection(db, this.collectionName),
        where('isPublished', '==', true),
        orderBy('publishedDate', 'desc')
      );
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as FirestoreArticle));
    } catch (error) {
      console.error('Error fetching published articles:', error);
      throw new Error('Failed to fetch published articles');
    }
  }

  async getDraftArticles(): Promise<FirestoreArticle[]> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockArticles.filter(article => !article.isPublished);
    }

    try {
      const q = query(
        collection(db, this.collectionName),
        where('isPublished', '==', false),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as FirestoreArticle));
    } catch (error) {
      console.error('Error fetching draft articles:', error);
      throw new Error('Failed to fetch draft articles');
    }
  }
}

export const articleService = new ArticleService();