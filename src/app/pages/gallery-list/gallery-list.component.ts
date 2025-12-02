import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../services/gallery.service';
import { Gallery } from '../../models/gallery.model';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CreateGalleryDialogComponent } from '../../dialogs/create-gallery-dialog/create-gallery-dialog.component';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-gallery-list',
  templateUrl: './gallery-list.component.html',
  styleUrls: ['./gallery-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatCardModule,
    MatProgressBarModule,
    MatButtonModule,
    MatTooltipModule,
    MatDialogModule
  ]
})
export class GalleryListComponent implements OnInit {
  galleries: Gallery[] = [];
  isLoading = true;

  constructor(
    private galleryService: GalleryService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadGalleries();
  }

  loadGalleries(): void {
    this.isLoading = true;
    this.galleryService.getUserGalleries().subscribe({
      next: (galleries) => {
        this.galleries = galleries;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading galleries', error);
        this.isLoading = false;
      }
    });
  }

  openGallery(gallery: Gallery): void {
    this.router.navigate(['/galleries', gallery.id]);
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateGalleryDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadGalleries();
      }
    });
  }

  deleteGallery(gallery: Gallery, event: Event): void {
    event.stopPropagation();
    if (confirm(`Delete gallery "${gallery.title}"? This action cannot be undone.`)) {
      this.galleryService.deleteGallery(gallery.id).subscribe({
        next: () => this.loadGalleries(),
        error: (error) => console.error('Error deleting gallery', error)
      });
    }
  }
}