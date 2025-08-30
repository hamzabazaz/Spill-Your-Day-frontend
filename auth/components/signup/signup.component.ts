import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DemoAngularMaterialModule } from '../../../../DemoAngularModule';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AuthserviceService } from '../../services/auth/authservice.service';

@Component({
  selector: 'app-signup',
  imports: [RouterModule,ReactiveFormsModule,FormsModule,DemoAngularMaterialModule,  CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
   signupForm!: FormGroup;
  hidePassword= true;

  constructor(private fb: FormBuilder,
    private authService:AuthserviceService,
    private snackBar: MatSnackBar,
    private router:Router
  ){
    this.signupForm=this.fb.group({
      name:[null,[Validators.required]],
      email:[null,[Validators.required,Validators.email]],
      password:[null, [Validators.required]],
      confirmPassword:[null, [Validators.required]],

    })
  }

  togglePasswordVisibility(){
    this.hidePassword=!this.hidePassword;
  }

  onSubmit(){
    console.log(this.signupForm.value);
    const password=this.signupForm.get("password")?.value;
    const confirmPassword=this.signupForm.get("confirmPassword")?.value;
    if(password!==confirmPassword){
      this.snackBar.open("Password does not match","Close",{duration:5000,panelClass:"error-snackbar"});
      return;
    }

    this.authService.signup(this.signupForm.value).subscribe((res)=>{
      console.log(res);
      if(res.id!=null){
        this.snackBar.open("Signup successful","Close",{duration:5000});
        this.router.navigateByUrl("/login");
      }else{
        this.snackBar.open("Signup failed. Try again","Close",{duration:5000,panelClass:"error-snackBar"})
      }
    })

  }


}
