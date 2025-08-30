import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DemoAngularMaterialModule } from '../../../../DemoAngularModule';
import { AuthserviceService } from '../../services/auth/authservice.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../services/storage/storage.service';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [RouterModule,ReactiveFormsModule,FormsModule,  CommonModule,DemoAngularMaterialModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!: FormGroup;
  hidePassword= true;

  constructor(private fb: FormBuilder,
    private authService:AuthserviceService,
    private snackBar:MatSnackBar,
    private router: Router
  ){
    this.loginForm=this.fb.group({
      
      email:[null,[Validators.required,Validators.email]],
      password:[null, [Validators.required]],
      

    })
  }

  togglePasswordVisibility(){
    this.hidePassword=!this.hidePassword;
  }

  onSubmit(){
    console.log(this.loginForm.value);
    

    this.authService.login(this.loginForm.value).subscribe((res)=>{
      console.log(res);
      if(res.userId!=null){
        const user={
          id: res.userId,
          role: res.userRole
        }
        StorageService.saveUser(user);
        StorageService.saveToken(res.jwt);

        if(StorageService.isAdminLoggedIn()){
          this.router.navigateByUrl("/admin/dashboard");
        }else if(StorageService.isFriendLoggedIn()){
          this.router.navigateByUrl("/friend/dashboard");
        }
        this.snackBar.open("Login successful","Close",{duration:5000});
        
      }else{
        this.snackBar.open("Invalid credentials","Close",{duration:5000,panelClass:"error-snackBar"})
      }
    })

  }

}
