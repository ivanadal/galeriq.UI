import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Gallery, Photo } from '../models/gallery.model';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private apiUrl = '/api/galleries';
  private galleriesSubject = new BehaviorSubject<Gallery[]>([]);
  public galleries$ = this.galleriesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getUserGalleries(): Observable<Gallery[]> {
    return this.http.get<Gallery[]>(this.apiUrl);
  }

  getGallery(id: string): Observable<Gallery> {
    return this.http.get<Gallery>(`${this.apiUrl}/${id}`);
  }

  getGalleryPhotos(galleryId: string): Observable<Photo[]> {
    return this.http.get<Photo[]>(`${this.apiUrl}/${galleryId}/photos`);
  }

  createGallery(gallery: Omit<Gallery, 'id' | 'createdAt' | 'updatedAt'>): Observable<Gallery> {
    return this.http.post<Gallery>(this.apiUrl, gallery);
  }

  updateGallery(id: string, gallery: Partial<Gallery>): Observable<Gallery> {
    return this.http.put<Gallery>(`${this.apiUrl}/${id}`, gallery);
  }

  deleteGallery(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  uploadPhoto(galleryId: string, file: File, title: string): Observable<Photo> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    return this.http.post<Photo>(`${this.apiUrl}/${galleryId}/photos`, formData);
  }

  deletePhoto(galleryId: string, photoId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${galleryId}/photos/${photoId}`);
  }
}