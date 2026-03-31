import { Component } from '@angular/core';
import { AboutComponent } from "../about/about.component";
import { ServicesComponent } from "../services/services.component";
import { TestimonialsComponent } from "../testimonials/testimonials.component";
import { ContactsComponent } from "../contacts/contacts.component";
import { ButtonComponent } from "../../shared/ui/button/button.component";

@Component({
  selector: 'app-home',
  imports: [AboutComponent, ServicesComponent, TestimonialsComponent, ContactsComponent, ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

}
