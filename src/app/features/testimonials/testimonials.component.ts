import { Component } from '@angular/core';
import { TitleComponent } from "../../shared/ui/title/title.component";

interface Testimonial {
  name: string;
  text: string;
  image: string;
  rating: number;
}
@Component({
  selector: 'app-testimonials',
  imports: [TitleComponent],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css',
})
export class TestimonialsComponent {
    testimonials: Testimonial[] = [
    {
      name: 'Courtney Henry',
      image: '/assets/c4edf1022e8d8e4f5e65a3d48109b8bdbea95a8b.png',
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
      rating: 5
    },
     {
      name: 'Courtney Henry',
      image: '/assets/c4edf1022e8d8e4f5e65a3d48109b8bdbea95a8b.png',
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
      rating: 5
    }, {
      name: 'Courtney Henry',
      image: '/assets/c4edf1022e8d8e4f5e65a3d48109b8bdbea95a8b.png',
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
      rating: 5
    }, {
      name: 'Courtney Henry',
      image: '/assets/c4edf1022e8d8e4f5e65a3d48109b8bdbea95a8b.png',
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
      rating: 5
    }
    
  
  ];

 stars = [1, 2, 3, 4, 5];
}
