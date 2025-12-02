export interface Photo {
  id: string;
  galleryId: string;
  url: string;
  title: string;
  description?: string;
  uploadedAt: Date;
}

export interface Gallery {
  id: string;
  userId: string;
  title: string;
  description?: string;
  thumbnail?: string;
  photoCount: number;
  createdAt: Date;
  updatedAt: Date;
}