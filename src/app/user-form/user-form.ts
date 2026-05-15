import { CommonModule } from '@angular/common';
import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Userservice } from '../userservice';
import { Usermodel } from '../usermodel';
@Component({
  selector: 'app-user-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit{
  users:Usermodel[]=[]
  user:Usermodel={
    userId:0,
    username:'',
    email:''
  }
  editMode:boolean=false

  constructor(private userservice:Userservice){


  }
  
  ngOnInit(): void {
    this.loadUsers();
    
  }
  loadUsers():void{
    this.userservice.getUser().subscribe((data)=>{
        this.users=data;
    })
  }
  saveUser(userForm:any):void{
    const user:Usermodel=userForm.value;
      if(this.editMode){
        this.userservice.updateUser(user).subscribe((data)=>{
            this.afterSave(userForm);
        })
      }
      else{

        this.userservice.addUser(user).subscribe((data)=>{
          this.afterSave(userForm);

        });
      }
      
  }
  resetForm(userForm:any){
    userForm.resetForm();
    this.editMode=false;
    this.user.userId=0;
    this.user.email=''
    this.user.username=''



  }
  afterSave(userForm:any){
    this.loadUsers();
    this.resetForm(userForm);

  }
  editUser(u:Usermodel){
    this.user={...u}
    this.editMode=true;
  }
  deleteUser(id:string){
    this.userservice.deleteUser(id).subscribe(()=>{
      this.loadUsers();
    })
  }
  cancel(userForm:any){
    userForm.resetForm();
    this.editMode=false
    
  }

}
