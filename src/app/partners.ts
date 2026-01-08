import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="partners-wrapper">
      <div class="floating-icon icon-pos-1"><div class="icon-box">🤝</div></div>
      <div class="floating-icon icon-pos-2"><div class="icon-box">🌍</div></div>
      <div class="floating-icon icon-pos-3"><div class="icon-box">💼</div></div>

      <div class="hero-section text-center text-white d-flex align-items-center justify-content-center position-relative z-1"
           style="background: linear-gradient(to bottom, rgba(8,8,8,0.3), #080808), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwq3ZckJVAaHxvGrd3EA19XB-dtbIbkwZObQ&s');
                  background-size: cover; background-position: center; min-height: 500px; width: 100%;">

        <div class="glass-container p-5 mx-3" style="max-width: 900px;">
          <h1 class="display-3 fw-bold mb-3" style="letter-spacing: -1px;">Our Partners</h1>
          <p class="lead mb-4 text-light-gray">
            You can achieve a very impressive effect by using our animated navbar,
            which is transparent on start, and change the color after the scroll.
          </p>
          <button class="btn btn-light rounded-pill px-4 py-2 fw-bold">Become a Sponsor</button>
        </div>
      </div>

      <div class="container mt-5 mb-5 position-relative z-1">
        <h3 class="text-center mb-5 fw-bold text-white">Below are our Corporate Partners</h3>

        <div class="table-responsive glass-table-container rounded-4 p-4">
          <table class="table table-dark table-borderless align-middle mb-0" style="background: transparent;">
            <thead class="text-secondary border-bottom border-secondary">
              <tr>
                <th class="py-3 ps-4">Company</th>
                <th class="py-3 text-center">Trademark</th>
                <th class="py-3">Sponsorship</th>
                <th class="py-3 text-end pe-4">Go to Website</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let affiliate of corporateAffiliates" class="table-row-hover">
                <td class="ps-4 py-4 fw-bold text-white">{{ affiliate.corpName }}</td>
                <td class="text-center">
                  <div class="bg-white rounded d-inline-flex align-items-center justify-content-center" style="width: 100px; height: 60px;">
                    <img [src]="affiliate.icon" [alt]="affiliate.corpName" style="max-height: 40px; max-width: 80px;">
                  </div>
                </td>
                <td class="text-info">{{ affiliate.tier }}</td>
                <td class="text-end pe-4">
                  <a href="#" class="btn btn-dark-glass btn-sm rounded-pill px-3">View website</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Global Wrapper - Matches Home Page Dark Theme */
    .partners-wrapper {
      background-color: #080808;
      min-height: 100vh;
      color: white;
      position: relative;
      overflow-x: hidden;
      padding-bottom: 50px;
    }

    /* Glassmorphism Containers */
    .glass-container {
      background: rgba(20, 20, 20, 0.6);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      box-shadow: 0 15px 40px rgba(0,0,0,0.5);
    }

    .glass-table-container {
      background: #111;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }

    /* Typography */
    .text-light-gray {
      color: #b0b0b0;
    }

    /* Buttons */
    .btn-light {
      background-color: #ffffff;
      color: #000;
      border: none;
      transition: all 0.3s ease;
    }
    .btn-light:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(255,255,255,0.2);
    }

    .btn-dark-glass {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.2);
      text-decoration: none;
    }
    .btn-dark-glass:hover {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }

    /* Table Styles */
    .table-row-hover {
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      transition: background-color 0.2s ease;
    }
    .table-row-hover:last-child {
      border-bottom: none;
    }
    .table-row-hover:hover {
      background-color: rgba(255, 255, 255, 0.03);
    }

    /* Floating Background Icons */
    .floating-icon {
      position: absolute;
      z-index: 0;
      animation: float 8s ease-in-out infinite;
      opacity: 0.5;
    }
    .icon-box {
      width: 50px;
      height: 50px;
      background: rgba(30, 30, 30, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      backdrop-filter: blur(2px);
    }

    /* Icon Positions */
    .icon-pos-1 { top: 100px; left: 5%; animation-delay: 0s; }
    .icon-pos-2 { top: 300px; right: 5%; animation-delay: 2s; }
    .icon-pos-3 { bottom: 100px; left: 15%; animation-delay: 4s; }

    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-15px) rotate(5deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }
  `]
})
export class Partners {
  corporateAffiliates = [
    { corpName: 'Microsoft', tier: 'Platinum', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
    { corpName: 'Apple, Inc.', tier: 'Gold', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { corpName: 'Amazon', tier: 'Silver', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { corpName: 'Google, Inc.', tier: 'Bronze', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' }
  ];
}
