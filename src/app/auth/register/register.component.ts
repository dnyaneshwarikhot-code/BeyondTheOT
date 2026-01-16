import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgxMaskDirective],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  form: FormGroup;
  states: any[] = [];
  isOtpSent: boolean = false;
  countdown: number = 60;
  resendDisabled: boolean = true;
  timerSubscription!: Subscription;
  numberIsVerified: boolean = false;
  otp: string = '';
  @ViewChild('registerCard', { static: false }) registerCard!: ElementRef;
  constructor(private fb: FormBuilder,

  ) {
    this.form = this.fb.group({
      U_firstName: ['', Validators.required],
      U_lastName: ['', Validators.required],
      U_email: ['', [Validators.required, Validators.email]],
      U_cityName: ['', Validators.required],
      U_stateId: ['', Validators.required],
      U_phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      U_consent: [null, Validators.required],
      otp: [null, Validators.required]
    });

  }

  ngOnInit(): void {
    this.getAllStates();
    setTimeout(() => {
      if (this.registerCard && this.registerCard.nativeElement) {
        this.registerCard.nativeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 150);
  }

  onSubmit() {

  }


  getAllStates() {

  }

  sendOtp() {
    // const phoneControl = this.form.get('U_phone');
    // if (phoneControl && phoneControl.value?.trim()) {
    //   const payload = {
    //     mobile: phoneControl.value.trim(),
    //     isRegistered: false
    //   };

    //   this.dataTransferService.sendOtp(payload).subscribe({
    //     next: (res: any) => {
    //       if (res.status == 200) {
    //         console.log('OTP sent successfully:', res);
    //         this.toastr.success(res.message || "OTP sent successfully");
    //         this.isOtpSent = true;
    //         const decryptedOtp = this.decodeOtp(res.key);
    //         console.log("decryptedOtp", decryptedOtp);
    //         this.otp=decryptedOtp;
    //         this.startCountdown();
    //       } else {
    //         this.toastr.error(res.message || 'Something Went Wrong');
    //       }
    //     },
    //     error: (err) => {
    //       console.error('Error sending OTP:', err);
    //       this.toastr.error(err.error?.message || "Failed to send OTP. Please try again.");
    //     }
    //   });
    // } else {
    //   this.toastr.error('Please enter a valid mobile number');
    // }
  }

  startCountdown() {
    // this.resendDisabled = true;
    // this.countdown = 60;
    // if (this.timerSubscription) {
    //   this.timerSubscription.unsubscribe();
    // }

    // this.timerSubscription = interval(1000).subscribe(() => {
    //   if (this.countdown > 0) {
    //     this.countdown--;
    //   } else {
    //     this.resendDisabled = false;
    //     this.timerSubscription.unsubscribe();
    //   }
    // });
  }

  submitOtp() {
    const otpControl = this.form.get('otp')?.value || '';
    if (otpControl.trim() === this.otp) {
      console.log('OTP matched');
      this.numberIsVerified = true;
    } else {
      // this.toastr.error("Incorrect OTP");
    }
    // if (phoneControl && phoneControl.value?.trim()) {
    //   const payload = {
    //     mobile: phoneControl.value.trim(),
    //     otp:this.otp
    //   };

    //   this.dataTransferService.verifyOtp(payload).subscribe({
    //     next: (res: any) => {
    //       if (res.status == 200) {
    //         this.toastr.success(res.message || "Number verified successfully");
    //        this.numberIsVerified=true;
    //       } else {
    //         this.toastr.error(res.message || 'Something went wrong');
    //       }
    //     },
    //     error: (err) => {
    //       console.error('Failed to verify number:', err);
    //       this.toastr.error(err.error?.message || "Failed to verify number");
    //     }
    //   });
    // } else {
    //   this.toastr.error('Please enter a valid mobile number');
    // } 
  }


  decodeOtp(encodedOtp: string | null | undefined): string {
    if (!encodedOtp) {
      console.error("decodeOtp: OTP key is null or undefined");
      return "";
    }

    try {
      return atob(encodedOtp);
    } catch (error) {
      console.error("decodeOtp: Error decoding OTP", error);
      return "";
    }
  }





}
