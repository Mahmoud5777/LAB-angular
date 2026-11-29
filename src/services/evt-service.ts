import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EvtModel } from '../Models/EvtModel';

@Injectable({
  providedIn: 'root',
})
export class EvtService {

  constructor(private http: HttpClient) { }
  
    getAllEvents() {
      return this.http.get<EvtModel[]>('http://localhost:3000/events');
    }
}
