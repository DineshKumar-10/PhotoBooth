
import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {

  @ViewChild('logoVideo')
  logoVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit(): void {
    const video = this.logoVideo?.nativeElement;

    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;

    const playVideo = (): void => {
      video.play().catch((error: unknown) => {
        console.warn('Logo autoplay was blocked:', error);
      });
    };

    if (video.readyState >= 2) {
      playVideo();
    } else {
      video.addEventListener('canplay', playVideo, { once: true });
      video.load();
    }
  }

  ngOnDestroy(): void {
    const video = this.logoVideo?.nativeElement;

    if (video) {
      video.pause();
    }
  }
}