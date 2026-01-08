import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-wrapper">
      <div class="floating-icon icon-pos-1"><div class="icon-box">📢</div></div>
      <div class="floating-icon icon-pos-2"><div class="icon-box">💡</div></div>
      <div class="floating-icon icon-pos-3"><div class="icon-box">🎁</div></div>

      <div class="hero-section text-center text-white d-flex align-items-center justify-content-center position-relative z-1"
           style="background: linear-gradient(to bottom, rgba(8,8,8,0.4), #080808), url('https://iso.500px.com/wp-content/uploads/2019/09/Emerald-Lake-by-Hayden-Scott--1500x1000.jpeg');
                  background-size: cover; background-position: center; min-height: 500px; width: 100%;">

        <div class="glass-container p-5 mx-3" style="max-width: 900px;">
          <h1 class="display-3 fw-bold mb-3" style="letter-spacing: -1px;">About the Organization</h1>
          <p class="lead mb-4 text-light-gray">
            Learn how the team and committee leadership are shaping the world of conferences,
            get the latest conference news, and contact us for guidance.
          </p>
          <button class="btn btn-light rounded-pill px-4 py-2 fw-bold">Learn More</button>
        </div>
      </div>

      <div class="container mt-5 mb-5 position-relative z-1">
        <div class="row justify-content-center">
          <div class="col-lg-10">
            <div class="glass-card p-5 rounded-4">
              <h2 class="fw-bold mb-4 text-white">Our Mission</h2>

              <p class="text-secondary-light lead" style="line-height: 1.8;">
                We believe in transparency, cooperation globally, and the free exchange of talent and ideas.
                A forum for the sharing of these technical and humanitarian discussions is given for meetings,
                conferences and other events. We are also committed to creating a secure, constructive and
                supportive atmosphere for all participants in conferences, activities and meetings who
                participate in these discussions with us.
              </p>

              <div class="my-5 text-center">
                <button class="btn btn-gold-glass px-5 py-3 rounded-pill fw-bold" (click)="triggerGiftAlert()">
                  <span class="me-2">🎁</span> Click here to get a FREE Gift!
                </button>
              </div>

              <p class="text-secondary-light lead" style="line-height: 1.8;">
                Conferences are a part of the legacy of this organization and continue today to be a catalyst
                for creativity. We are committed to developing strategies that support and expand the
                conference activities throughout the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Global Wrapper */
    .about-wrapper {
      background-color: #080808;
      min-height: 100vh;
      color: white;
      position: relative;
      overflow-x: hidden;
      padding-bottom: 50px;
    }

    /* Glassmorphism Styles */
    .glass-container {
      background: rgba(20, 20, 20, 0.6);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      box-shadow: 0 15px 40px rgba(0,0,0,0.5);
    }

    .glass-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(5px);
    }

    /* Typography */
    .text-light-gray {
      color: #b0b0b0;
    }
    .text-secondary-light {
      color: #ccc;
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

    .btn-gold-glass {
      background: rgba(255, 215, 0, 0.15);
      color: #ffd700;
      border: 1px solid rgba(255, 215, 0, 0.3);
      transition: all 0.3s ease;
    }
    .btn-gold-glass:hover {
      background: rgba(255, 215, 0, 0.25);
      box-shadow: 0 0 20px rgba(255, 215, 0, 0.2);
      transform: scale(1.02);
      color: white;
    }

    /* Floating Background Icons */
    .floating-icon {
      position: absolute;
      z-index: 0;
      animation: float 7s ease-in-out infinite;
      opacity: 0.4;
    }
    .icon-box {
      width: 55px;
      height: 55px;
      background: rgba(30, 30, 30, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      backdrop-filter: blur(3px);
    }

    /* Icon Positions */
    .icon-pos-1 { top: 15%; left: 8%; animation-delay: 0s; }
    .icon-pos-2 { top: 40%; right: 10%; animation-delay: 2s; }
    .icon-pos-3 { bottom: 15%; left: 20%; animation-delay: 4s; }

    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-18px) rotate(3deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }
  `]
})
export class About {
  triggerGiftAlert() {
    alert("Congratulations! You clicked for a FREE Gift!");
  }
}
