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
  // where 
} from 'firebase/firestore';
import { db, isFirebaseReady } from '../lib/firebase';
import { StoryFormData, Story } from '../types/story';

const mockStories: Story[] = [
  {
    id: '1',
    title: 'Pengrajin Perak Terakhir di Kotagede',
    description: 'Cerita tentang pengrajin perak tradisional yang masih bertahan di tengah modernisasi Kotagede.',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-15T10:00:00.000Z',
    updatedAt: '2024-01-15T10:00:00.000Z',
    status: 'Published',
    isPublished: true
  },
  {
    id: '2',
    title: 'Jejak Sejarah Masjid Agung Kotagede',
    description: 'Menelusuri sejarah dan arsitektur Masjid Agung Kotagede yang menjadi saksi bisu peradaban Mataram.',
    image: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&w=400',
    createdAt: '2024-01-14T09:00:00.000Z',
    updatedAt: '2024-01-14T09:00:00.000Z',
    status: 'Draft',
    isPublished: false
  }
];

let mockIdCounter = 3;

class StoryService {
  private collectionName = 'stories';

  async createStory(storyData: StoryFormData & { isPublished: boolean }): Promise<Story> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const now = new Date().toISOString();
      const newStory: Story = {
        id: mockIdCounter.toString(),
        title: storyData.title,
        description: storyData.description,
        image: storyData.image,
        createdAt: now,
        updatedAt: now,
        status: storyData.isPublished ? 'Published' : 'Draft',
        isPublished: storyData.isPublished
      };
      
      mockStories.unshift(newStory);
      mockIdCounter++;
      
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      return newStory;
    }

    try {
      const now = new Date().toISOString();
      const newStory: Omit<Story, 'id'> = {
        title: storyData.title,
        description: storyData.description,
        image: storyData.image,
        createdAt: now,
        updatedAt: now,
        status: storyData.isPublished ? 'Published' : 'Draft',
        isPublished: storyData.isPublished
      };

      const docRef = await addDoc(collection(db, this.collectionName), newStory);
      
      return {
        id: docRef.id,
        ...newStory
      };
    } catch (error) {
      console.error('Error creating story:', error);
      throw new Error('Failed to create story');
    }
  }

  async getAllStories(): Promise<Story[]> {
    if (!isFirebaseReady || !db) {
      // Return mock data when Firebase is not ready
      console.log('Using mock data - Firebase not configured');
      await new Promise(resolve => setTimeout(resolve, 300));
      return [...mockStories];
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
      } as Story));
    } catch (error) {
      console.error('Error fetching stories:', error);
      throw new Error('Failed to fetch stories');
    }
  }

  async getStoryById(id: string): Promise<Story | null> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockStories.find(story => story.id === id) || null;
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
      } as Story;
    } catch (error) {
      console.error('Error fetching story:', error);
      throw new Error('Failed to fetch story');
    }
  }

  async updateStory(id: string, updates: Partial<Story>): Promise<void> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const storyIndex = mockStories.findIndex(story => story.id === id);
      if (storyIndex !== -1) {
        mockStories[storyIndex] = {
          ...mockStories[storyIndex],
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
      console.error('Error updating story:', error);
      throw new Error('Failed to update story');
    }
  }

  async deleteStory(id: string): Promise<void> {
    if (!isFirebaseReady || !db) {
      // Use mock data when Firebase is not ready
      const storyIndex = mockStories.findIndex(story => story.id === id);
      if (storyIndex !== -1) {
        mockStories.splice(storyIndex, 1);
      }
      await new Promise(resolve => setTimeout(resolve, 300));
      return;
    }

    try {
      const docRef = doc(db, this.collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting story:', error);
      throw new Error('Failed to delete story');
    }
  }
}

export const storyService = new StoryService();