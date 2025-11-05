export interface StoryFormData {
  title: string;
  description: string;
  image: string;
}

export interface Story {
  id?: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  status: 'Draft' | 'Published';
  isPublished: boolean;
}