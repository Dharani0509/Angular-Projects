import { Component } from '@angular/core';

@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.css']
})
export class PasswordComponent {

  
username: string = '';
  newPassword: string = '';
  confirmPassword: string = '';

  showNewPassword: boolean = false;
  showConfirmPassword: boolean = false;

  toggleNewPassword() {
    this.showNewPassword = !this.showNewPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  resetPassword() {
    if (!this.username || !this.newPassword || !this.confirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Add API call or logic here
    alert('Password reset successful!');
  }

}
  
 
// username: string = '';
//   newPassword: string = '';
//   confirmPassword: string = '';

//   showNewPassword: boolean = false;
//   showConfirmPassword: boolean = false;

//   toggleNewPassword() {
//     this.showNewPassword = !this.showNewPassword;
//   }

//   toggleConfirmPassword() {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   resetPassword() {
//     if (this.newPassword === this.confirmPassword) {
//       alert('Password reset successful!');
//     } else {
//       alert('Passwords do not match!');
   
//     }
//   }
// }


