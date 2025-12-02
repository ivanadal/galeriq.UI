import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../services/gallery.service';
import { Gallery, Photo } from '../../models/gallery.model';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-gallery-detail',
  templateUrl: './gallery-detail.component.html',
  styleUrls: ['./gallery-detail.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatTooltipModule
  ]
})
export class GalleryDetailComponent implements OnInit {
  gallery: Gallery | null = null;
  photos: Photo[] = [];
  isLoading = true;
  selectedPhoto: Photo | null = null;
  isUploadingPhoto = false;

  constructor(
    private galleryService: GalleryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.loadGallery(params['id']);
    });
  }

  loadGallery(id: string): void {
    this.isLoading = true;
    this.galleryService.getGallery(id).subscribe({
      next: (gallery) => {
        this.gallery = gallery;
        this.loadPhotos(id);
      },
      error: (error) => {
        console.error('Error loading gallery', error);
        this.isLoading = false;
      }
    });
  }

  loadPhotos(galleryId: string): void {
    this.galleryService.getGalleryPhotos(galleryId).subscribe({
      next: (photos) => {
        this.photos = photos;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading photos', error);
        this.isLoading = false;
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files;

    if (files && files.length > 0 && this.gallery) {
      this.isUploadingPhoto = true;
      const file = files[0];

      this.galleryService.uploadPhoto(this.gallery.id, file, file.name).subscribe({
        next: () => {
          this.loadPhotos(this.gallery!.id);
          this.isUploadingPhoto = false;
        },
        error: (error) => {
          console.error('Error uploading photo', error);
          this.isUploadingPhoto = false;
        }
      });
    }
  }

  deletePhoto(photo: Photo): void {
    if (this.gallery && confirm(`Delete photo "${photo.title}"?`)) {
      this.galleryService.deletePhoto(this.gallery.id, photo.id).subscribe({
        next: () => this.loadPhotos(this.gallery!.id),
        error: (error) => console.error('Error deleting photo', error)
      });
    }
  }

  openPhoto(photo: Photo): void {
    this.selectedPhoto = photo;
  }

  closePhotoViewer(): void {
    this.selectedPhoto = null;
  }

  goBack(): void {
    this.router.navigate(['/galleries']);
  }
}