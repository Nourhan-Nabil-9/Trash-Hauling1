import { Component } from '@angular/core';
import { ButtonComponent } from "../../shared/ui/button/button.component";
import { TitleComponent } from "../../shared/ui/title/title.component";

@Component({
  selector: 'app-services',
  imports: [ButtonComponent, TitleComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
services = [
    { 
      title: 'Waste Collection', 
      img: '/assets/3b2cd230b51e46d3d5bb005d1e122864372c48f7.png',
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled."
    },
    { 
      title: 'Industrial Waste', 
      img: '/assets/2f88a637fba758a9dda73825ff383b42c06233e8.png',
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled."
    },
    { 
      title: 'Recycling', 
      img: '/assets/03a48f105c96be21672060676b836291c441e6b3.jpg',
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled."
    }
  ];
}
