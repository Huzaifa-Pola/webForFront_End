import { Component } from '@angular/core';

@Component({
  selector: 'banner',
  templateUrl: 'banner.component.html',
  styleUrls: ['banner.component.scss'],
})
export class BannerComponent {
    slides = [
        {image: '../../../../assets/images/e-commercer-banner-1.jpg',text: 'Welcome to Online Bazar - Your one-stop shop for everything!'},
       { image:'../../../../assets/images/banner-3.jpg',text: 'Find the best deals on our wide range of products'},
        {image:'../../../../assets/images/banner-4.jpg', text: 'Shop smarter, shop faster!'}
      ];
//       currentIndex = 0;
//   autoSlideInterval: any;

//   ngOnInit() {
//     this.startAutoSlide();
//   }

//   ngOnDestroy() {
//     clearInterval(this.autoSlideInterval);
//   }

//   startAutoSlide() {
//     this.autoSlideInterval = setInterval(() => {
//       this.nextSlide();
//     }, 5000);
//   }

//   prevSlide() {
//     this.currentIndex = (this.currentIndex === 0) ? this.images.length - 1 : this.currentIndex - 1;
//   }

//   nextSlide() {
//     this.currentIndex = (this.currentIndex === this.images.length - 1) ? 0 : this.currentIndex + 1;
//   }

//   goToSlide(index: number) {
//     this.currentIndex = index;
//   }
}
