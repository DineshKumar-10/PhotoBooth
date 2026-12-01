// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-gallery',
// //   templateUrl: './gallery.component.html',
// //   styleUrls: ['./gallery.component.css']
// // })
// // export class GalleryComponent {
// //   images = [
// //     'assets/gallery/Hdf009efeadd34d61bd02d36ef084df1c2.jpg_720x720q50.avif',
// //     'assets/gallery/OIP.webp',
// //     'assets/gallery/OIP.webp',
// //     // 'assets/gallery/Beige and Green Simple Photo.png',
// //     // 'assets/gallery/BlogLog.jpeg',
// //     // 'assets/gallery/cycling-bicycle.gif',
// //     'assets/gallery/360 photo booth.webp',
// //     'assets/gallery/360 spin photo booth gif.gif',
// //     'assets/gallery/360 spin photo booth.png'
// //   ];

// //   selectedImage: string | null = null;

// //   open(img: string) {
// //     this.selectedImage = img;
// //   }

// //   close() {
// //     this.selectedImage = null;
// //   }
// // }





// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-gallery',
//   templateUrl: './gallery.component.html',
//   styleUrls: ['./gallery.component.css']
// })
// export class GalleryComponent {

//   activeTab: 'images' | 'videos' = 'images';

//   images = [
//     'assets/gallery/Hdf009efeadd34d61bd02d36ef084df1c2.jpg_720x720q50.avif',
//     'assets/gallery/OIP.webp',
//     'assets/gallery/OIP.webp',
//     'assets/gallery/360 photo booth.webp',
//     'assets/gallery/360 spin photo booth.png',
//     'assets/gallery/360 spin photo booth gif.gif'
//   ];

//   videos = [
//     'assets/gallery/video1.mp4',
//     'assets/gallery/video2.mp4',
//     'assets/gallery/video3.mp4'
//   ];

//   selectedImage: string | null = null;

//   open(img: string) {
//     this.selectedImage = img;
//   }

//   close() {
//     this.selectedImage = null;
//   }
// }





import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {

  activeTab: 'images' | 'videos' = 'images';

  images: string[] = [
    'assets/gallery/Hdf009efeadd34d61bd02d36ef084df1c2.jpg_720x720q50.avif',
    'assets/gallery/OIP.webp',
    'assets/gallery/OIP.webp',
    'assets/gallery/360 photo booth.webp',
    'assets/gallery/360 spin photo booth.png',
    'assets/gallery/360 spin photo booth gif.gif'
  ];

  videos: string[] = [
    'assets/gallery/video1.mp4',
    'assets/gallery/video2.mp4',
    'assets/gallery/video3.mp4'
  ];

  selectedIndex: number | null = null;

  touchStartX = 0;
  touchEndX = 0;

  get selectedImage(): string | null {
    if (this.selectedIndex === null) {
      return null;
    }

    return this.images[this.selectedIndex];
  }

  open(index: number): void {
    this.selectedIndex = index;
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.selectedIndex = null;
    document.body.style.overflow = '';
  }

  previous(): void {
    if (this.selectedIndex === null) {
      return;
    }

    this.selectedIndex =
      (this.selectedIndex - 1 + this.images.length) %
      this.images.length;
  }

  next(): void {
    if (this.selectedIndex === null) {
      return;
    }

    this.selectedIndex =
      (this.selectedIndex + 1) % this.images.length;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {

    if (this.selectedIndex === null) {
      return;
    }

    if (event.key === 'Escape') {
      this.close();
    }

    if (event.key === 'ArrowRight') {
      this.next();
    }

    if (event.key === 'ArrowLeft') {
      this.previous();
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].screenX;

    const difference = this.touchStartX - this.touchEndX;

    if (Math.abs(difference) < 50) {
      return;
    }

    if (difference > 0) {
      this.next();
    } else {
      this.previous();
    }
  }
}
