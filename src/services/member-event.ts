import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { memberEvents } from '../Models/membreEvents';

@Injectable({
  providedIn: 'root',
})
export class MemberEvent {
    constructor(private http: HttpClient) { }
  
  getAllmemberEvents() {
    return this.http.get<memberEvents[]>('http://localhost:3000/membreEvents');
  }
  
}
