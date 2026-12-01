
import { Component, HostListener, OnDestroy } from '@angular/core';

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnDestroy {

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

  instagramReels = [
    {
      url: 'https://www.instagram.com/reel/DTc80kQj2hU/',
      title: 'Magizh Magic Touch Event Reel'
    },
    {
      url: 'https://www.instagram.com/reel/DbGDsecv72F/',
      title: 'Photo Booth Event Experience'
    },
    {
      url: 'https://www.instagram.com/reel/DUvX4eRj1nW/',
      title: 'Beautiful Event Memories'
    }
  ];

  selectedIndex: number | null = null;

  touchStartX = 0;
  touchEndX = 0;

  private previousBodyOverflow = '';

  get selectedImage(): string | null {
    if (this.selectedIndex === null) {
      return null;
    }

    return this.images[this.selectedIndex];
  }

  // Switch to Images tab
  showImages(): void {
    this.activeTab = 'images';
  }

  // Switch to Videos tab and load Instagram embeds
  showVideos(): void {
    this.activeTab = 'videos';

    // Allow Angular to render the Instagram blockquotes first.
    setTimeout(() => {
      this.loadInstagramEmbeds();
    }, 500);
  }

  // Load Instagram embed script only once
  private loadInstagramEmbeds(): void {
    if (window.instgrm?.Embeds) {
      window.instgrm.Embeds.process();
      return;
    }

    const existingScript = document.getElementById(
      'instagram-embed-script'
    ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener(
        'load',
        () => window.instgrm?.Embeds?.process(),
        { once: true }
      );

      // Also process if the script was already loaded.
      setTimeout(() => {
        window.instgrm?.Embeds?.process();
      }, 500);

      return;
    }

    const script = document.createElement('script');

    script.id = 'instagram-embed-script';
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;

    script.onload = () => {
      window.instgrm?.Embeds?.process();
    };

    document.body.appendChild(script);
  }

  // Open image preview
  open(index: number): void {
    this.selectedIndex = index;

    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  // Close image preview
  close(): void {
    this.selectedIndex = null;
    document.body.style.overflow = this.previousBodyOverflow;
  }

  // Previous image
  previous(): void {
    if (this.selectedIndex === null) {
      return;
    }

    this.selectedIndex =
      (this.selectedIndex - 1 + this.images.length) % this.images.length;
  }

  // Next image
  next(): void {
    if (this.selectedIndex === null) {
      return;
    }

    this.selectedIndex =
      (this.selectedIndex + 1) % this.images.length;
  }

  // Keyboard navigation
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

  // Mobile swipe start
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  // Mobile swipe end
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

  ngOnDestroy(): void {
    document.body.style.overflow = this.previousBodyOverflow;
  }
}