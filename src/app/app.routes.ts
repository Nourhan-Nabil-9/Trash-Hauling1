import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AboutComponent } from './features/about/about.component';
import { ServicesComponent } from './features/services/services.component';
import { TestimonialsComponent } from './features/testimonials/testimonials.component';
import { ContactsComponent } from './features/contacts/contacts.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
{path:'' ,component:HomeComponent},
{path:'home' ,component:HomeComponent},
{path:'about' ,component:AboutComponent},
{path:'services' ,component:ServicesComponent},
{path:'testimonials' ,component:TestimonialsComponent},
{path:'contacts' ,component:ContactsComponent},
{path:'**' ,component:NotFoundComponent},
];
