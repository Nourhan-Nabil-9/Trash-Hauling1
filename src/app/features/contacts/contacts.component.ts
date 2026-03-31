import { AuthServicse } from './../../core/auth/services/auth.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, AbstractControl, FormBuilder } from '@angular/forms';
import { Subscription } from 'rxjs';
import { TitleComponent } from "../../shared/ui/title/title.component";

@Component({
  selector: 'app-contacts',
  imports: [ReactiveFormsModule, TitleComponent],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.css',
})
export class ContactsComponent {
 private readonly httpClient=inject(HttpClient);
 private readonly authServicse =inject(AuthServicse)
private readonly fb =inject(FormBuilder);

showSuccessToast:boolean=false;

 contactForm:FormGroup=this.fb.nonNullable.group({
  name :['',[Validators.required, Validators.minLength(3)]],
  email:['',[Validators.email, Validators.required]],
  phone:['',[Validators.required,Validators.pattern(/^\+20(10|11|12|15)\d{8}$/)]]
 })

 contactSubscribe:Subscription=new Subscription();
//  submitForm():void{
//   if(this.contactForm.valid){
//     console.log(this.contactForm.value);
//     this.contactSubscribe = this.authServicse.sendContact(this.contactForm.value).subscribe({

//     next: (res) => {
//        if (res.message === "Email sent successfully") {
//             console.log(res);
//             console.log('API Response:', res)
//             this.contactForm.reset(); 
//             this.showSuccessToast = true;

//             setTimeout(() => {
//               this.showSuccessToast = false;
//             }, 3000);
//           }
//         },
//         error: (err) => {
//           console.log(err);
          
//         }

//       })
//     } else {
//       this.contactForm.markAllAsTouched();
//     }
//   }
submitForm(): void {
  if (this.contactForm.valid) {
    this.authServicse.sendContact(this.contactForm.value).subscribe({
      next: (res) => {
        
        this.showSuccessToast = true;
        this.contactForm.reset();
        setTimeout(() => this.showSuccessToast = false, 3000);
      },
      error: (err) => {
        console.log('Error Happened:', err);
  
  this.showSuccessToast = true; 
  setTimeout(() => this.showSuccessToast = false, 3000);
      }
    });
  } else {
    this.contactForm.markAllAsTouched();
  }
}
    }
  

