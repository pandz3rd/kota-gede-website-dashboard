export interface BodyComponent {
  type: 'bodyText' | 'singleImage' | 'multipleImage' | 'video' | 'bodyTitle' | 'subtitle';
  id: number;
  value: string;
}

export interface ArticleFormData {
  title: string;
  slug: string;
  excerpt: string;
  imageContainer: string;
  publishedDate: string;
  isPublished: boolean;
}