import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServicse {
  private readonly httpClient =inject(HttpClient);
  private readonly roter= inject(Router);


   sendContact(data:object):Observable<any>{
    return this.httpClient.post('http://upskilling-egypt.com:3001/contact' ,data)
  }
}
