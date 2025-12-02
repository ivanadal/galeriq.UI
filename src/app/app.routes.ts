import { Routes } from '@angular/router';
import { GalleryListComponent } from './pages/gallery-list/gallery-list.component';
import { GalleryDetailComponent } from './pages/gallery-detail/gallery-detail.component';

export const routes: Routes = [
    {
        path: 'galleries',
        children: [
            { path: '', component: GalleryListComponent },
            { path: ':id', component: GalleryDetailComponent }
        ]
    }
];
