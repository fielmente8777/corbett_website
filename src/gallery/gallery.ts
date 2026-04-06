import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

interface GalleryImage {
  src: string;
  category: string;
  alt: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatToolbarModule,
    MatDividerModule,
    MatGridListModule,
    ReactiveFormsModule,
  ],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  selectedCategory = 'All';

  categories: string[] = [
    'All',
    'Halls',
    'Kitchen',
    'Lobby',
    'Pool',
    'Room',
    'Water Park',
    'Adventure Activities',
    'Kids Zone',
    'Weddings',
  ];

  images: GalleryImage[] = [
    { src: 'images/hall-img1.jpg', category: 'Halls', alt: 'Hall 1' },
    { src: 'images/hall-img2.jpg', category: 'Halls', alt: 'Hall 2' },
    { src: 'images/hall-img4.jpg', category: 'Halls', alt: 'Hall 4' },
    { src: 'images/hall-img5.jpg', category: 'Halls', alt: 'Hall 5' },
    { src: 'images/mgallery-img4.jpg', category: 'Halls', alt: 'Hall 6' },
    { src: 'images/hall-img3.jpg', category: 'Halls', alt: 'Hall 3' },

    { src: 'images/kitchen-img1.jpg', category: 'Kitchen', alt: 'Kitchen 1' },
    { src: 'images/kitchen-img2.jpg', category: 'Kitchen', alt: 'Kitchen 2' },
    { src: 'images/kitchen-img3.jpg', category: 'Kitchen', alt: 'Kitchen 3' },
    { src: 'images/kitchen-img4.jpg', category: 'Kitchen', alt: 'Kitchen 4' },
    { src: 'images/kitchen-img5.jpg', category: 'Kitchen', alt: 'Kitchen 5' },
    { src: 'images/kitchen-img6.jpg', category: 'Kitchen', alt: 'Kitchen 6' },
    { src: 'images/kitchen-img7.jpg', category: 'Kitchen', alt: 'Kitchen 7' },

    { src: 'images/lobby-img1.jpg', category: 'Lobby', alt: 'Lobby 1' },
    { src: 'images/lobby-img5.jpg', category: 'Lobby', alt: 'Lobby 5' },
    { src: 'images/lobby-img7.jpg', category: 'Lobby', alt: 'Lobby 7' },
    { src: 'images/lobby-img8.jpg', category: 'Lobby', alt: 'Lobby 8' },
    { src: 'images/lobby-img9.jpg', category: 'Lobby', alt: 'Lobby 9' },
    { src: 'images/lobby-img2.jpg', category: 'Lobby', alt: 'Lobby 2' },
    { src: 'images/lobby-img3.jpg', category: 'Lobby', alt: 'Lobby 3' },
    { src: 'images/lobby-img4.jpg', category: 'Lobby', alt: 'Lobby 4' },
    { src: 'images/lobby-img6.jpg', category: 'Lobby', alt: 'Lobby 6' },

    { src: 'images/pool-img01.jpg', category: 'Pool', alt: 'Pool 1' },
    { src: 'images/pool-img02.jpg', category: 'Pool', alt: 'Pool 2' },
    { src: 'images/pool-img03.jpg', category: 'Pool', alt: 'Pool 3' },
    { src: 'images/pool-img04.jpg', category: 'Pool', alt: 'Pool 4' },
    { src: 'images/mgallery-img11.jpg', category: 'Pool', alt: 'Pool 5' },
    { src: 'images/mgallery-img3.jpg', category: 'Pool', alt: 'Pool 6' },
    
    { src: 'images/room-img9.jpg', category: 'Room', alt: 'Room 9' },
    { src: 'images/room-img10.jpg', category: 'Room', alt: 'Room 10' },
    { src: 'images/room-img11.jpg', category: 'Room', alt: 'Room 11' },
    { src: 'images/room-img12.jpg', category: 'Room', alt: 'Room 12' },
    { src: 'images/room-img13.jpg', category: 'Room', alt: 'Room 13' },
    { src: 'images/room-img14.jpg', category: 'Room', alt: 'Room 14' },
    { src: 'images/room-img1.jpg', category: 'Room', alt: 'Room 1' },
    { src: 'images/room-img3.jpg', category: 'Room', alt: 'Room 3' },
    { src: 'images/room-img2.jpg', category: 'Room', alt: 'Room 2' },
    { src: 'images/room-img4.jpg', category: 'Room', alt: 'Room 4' },
    { src: 'images/room-img5.jpg', category: 'Room', alt: 'Room 5' },
    { src: 'images/room-img6.jpg', category: 'Room', alt: 'Room 6' },
    { src: 'images/room-img7.jpg', category: 'Room', alt: 'Room 7' },
    { src: 'images/room-img8.jpg', category: 'Room', alt: 'Room 8' },

    { src: 'images/water-park-img1.jpg', category: 'Water Park', alt: 'Water Park 1' },
    { src: 'images/water-park-img2.jpg', category: 'Water Park', alt: 'Water Park 2' },
    { src: 'images/water-park-img3.jpg', category: 'Water Park', alt: 'Water Park 3' },
    { src: 'images/water-park-img5.jpg', category: 'Water Park', alt: 'Water Park 5' },
    //{ src: 'images/mgallery-img10.jpg', category: 'Water Park', alt: 'Water Park 6' },
    //{ src: 'images/mgallery-img9.jpg', category: 'Water Park', alt: 'Water Park 7' }, 
  
    
    { src: 'images/mgallery-img1.jpg', category: 'Adventure Activities', alt: 'Adventure Activities 1' },
    { src: 'images/mgallery-img5.jpg', category: 'Adventure Activities', alt: 'Adventure Activities 2' },
    { src: 'images/mgallery-img2.jpg', category: 'Adventure Activities', alt: 'Adventure Activities 5' },

    { src: 'images/mgallery-img7.jpg', category: 'Kids Zone', alt: 'Kids Zone 1' },
    //{ src: 'images/water-park-img4.jpg', category: 'Kids Zone', alt: 'Kids Zone 2' },

    { src: 'images/wedding-gal3.jpg', category: 'Weddings', alt: 'Weddings 1' },
    { src: 'images/wedding-gal4.jpg', category: 'Weddings', alt: 'Weddings 2' },
    { src: 'images/wedding-gal5.jpg', category: 'Weddings', alt: 'Weddings 3' },
    { src: 'images/wedding-gal6.jpg', category: 'Weddings', alt: 'Weddings 4' },
    { src: 'images/wedding-gal7.jpg', category: 'Weddings', alt: 'Weddings 5' },
    { src: 'images/wedding-gal8.jpg', category: 'Weddings', alt: 'Weddings 6' },
    { src: 'images/mgallery-img8.jpg', category: 'Weddings', alt: 'Weddings 7' },
  ];
    get filteredImages(): GalleryImage[] {
      if (this.selectedCategory === 'All') {
        return this.images;
      }
    return this.images.filter(img => img.category === this.selectedCategory);
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }
}
