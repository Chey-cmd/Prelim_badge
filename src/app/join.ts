import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="join-wrapper d-flex align-items-center position-relative">
      <div class="floating-icon icon-pos-1"><div class="icon-box">📝</div></div>
      <div class="floating-icon icon-pos-2"><div class="icon-box">🚀</div></div>
      <div class="floating-icon icon-pos-3"><div class="icon-box">✨</div></div>

      <div class="container position-relative z-1">
        <div class="row justify-content-center">
          <div class="col-lg-7">

            <div class="glass-card p-5 rounded-4 shadow-lg">
              <div class="text-center mb-5">
                <h2 class="display-4 fw-bold text-white mb-2">Join the Community</h2>
                <p class="text-secondary-light lead">
                  Register today to get exclusive access to our conferences and events.
                </p>
              </div>

              <div class="row g-4 mb-4">
                <div class="col-md-6">
                  <label class="form-label text-uppercase small fw-bold text-secondary-light tracking-wide">First Name</label>
                  <input [(ngModel)]="userFirst" class="form-control glass-input" placeholder="Enter first name">
                </div>
                <div class="col-md-6">
                  <label class="form-label text-uppercase small fw-bold text-secondary-light tracking-wide">Last Name</label>
                  <input [(ngModel)]="userLast" class="form-control glass-input" placeholder="Enter last name">
                </div>
              </div>

              <div class="mb-4 p-3 rounded-3" style="background: rgba(255,255,255,0.03); border-left: 3px solid #0dcaf0;">
                <p class="text-secondary-light small mb-0">Preview Name: <strong class="text-white">{{ userFirst }} {{ userLast }}</strong></p>
              </div>

              <div class="mb-4">
                <label class="form-label text-uppercase small fw-bold text-secondary-light tracking-wide">Email Address</label>
                <input [(ngModel)]="userEmail" type="email" class="form-control glass-input" placeholder="example@email.com">
                <p class="text-info small mt-2 mb-0" *ngIf="userEmail"><span class="opacity-50">Confirmation will be sent to:</span> {{ userEmail }}</p>
              </div>

              <div class="mb-5">
                <label class="form-label text-uppercase small fw-bold text-secondary-light tracking-wide">Institution / Affiliation</label>
                <input [(ngModel)]="userOrg" class="form-control glass-input" placeholder="University or Company">
                <p class="text-secondary-light small mt-2 mb-0 opacity-75">Affiliation: {{ userOrg }}</p>
              </div>

              <div class="d-grid">
                <button class="btn btn-light rounded-pill py-3 fw-bold fs-5 shadow-effect">Submit Registration</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Global Wrapper */
    .join-wrapper {
      background-color: #080808;
      min-height: 100vh; /* Full viewport height for centering */
      color: white;
      overflow-x: hidden;
      padding: 50px 0;
    }

    /* Glassmorphism Card */
    .glass-card {
      background: rgba(20, 20, 20, 0.7);
      backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }

    /* Custom Form Inputs */
    .glass-input {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      padding: 12px 15px;
      border-radius: 10px;
      transition: all 0.3s ease;
    }
    .glass-input:focus {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.3);
      color: white;
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.05);
    }
    .glass-input::placeholder {
      color: rgba(255, 255, 255, 0.3);
    }

    /* Typography Utilities */
    .text-secondary-light {
      color: #b0b0b0;
    }
    .tracking-wide {
      letter-spacing: 1px;
    }

    /* Button Styling */
    .btn-light {
      background-color: #ffffff;
      color: #000;
      border: none;
      transition: all 0.3s ease;
    }
    .shadow-effect:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(255, 255, 255, 0.2);
    }

    /* Floating Background Icons */
    .floating-icon {
      position: absolute;
      z-index: 0;
      animation: float 8s ease-in-out infinite;
      opacity: 0.3;
    }
    .icon-box {
      width: 70px;
      height: 70px;
      background: rgba(30, 30, 30, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      backdrop-filter: blur(2px);
    }

    /* Icon Positions */
    .icon-pos-1 { top: 10%; left: 5%; animation-delay: 0s; }
    .icon-pos-2 { bottom: 15%; right: 10%; animation-delay: 2s; }
    .icon-pos-3 { top: 40%; right: 5%; animation-delay: 4s; }

    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-25px) rotate(5deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }
  `]
})
export class Join {
  // Initial values as per your original data
  userFirst = 'Chean Ryan';
  userLast = 'Valencia';
  userEmail = 'cheanvalencia@gmail.com';
  userOrg = 'Holy Angel University';
}
