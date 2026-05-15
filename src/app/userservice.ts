import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usermodel } from './usermodel';
import id from '@angular/common/locales/id';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  private apiUrl="http://localhost:3000/users"
  constructor(private http:HttpClient){

  }
  getUser():Observable<Usermodel[]>{
    return this.http.get<Usermodel[]>(this.apiUrl);
  }
  addUser(user:Usermodel):Observable<Usermodel>{
    return this.http.post<Usermodel>(this.apiUrl,user);
  }
  updateUser(user:Usermodel):Observable<Usermodel>{
    return this.http.put<Usermodel>(`${this.apiUrl}/${user.userId}`,user);
  }
  deleteUser(id:string):Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}
