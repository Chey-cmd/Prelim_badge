import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-wrapper">
      <div class="floating-icon icon-pos-1">
        <div class="icon-box">📂</div>
      </div>
      <div class="floating-icon icon-pos-2">
        <div class="icon-box">👤</div>
      </div>
      <div class="floating-icon icon-pos-3">
        <div class="icon-box">📅</div>
      </div>
      <div class="floating-icon icon-pos-4">
        <div class="icon-box">🖼️</div>
      </div>
      <div class="floating-icon icon-pos-5">
        <div class="icon-box">⏱️</div>
      </div>

      <div class="container position-relative z-1 pt-5">
        <div class="text-center pt-5">

          <div class="d-inline-flex align-items-center justify-content-center px-3 py-2 mb-4 rounded-pill glass-badge">
            <span class="small me-2">Discover the all new Conference 2.0</span>
            <span class="small">→</span>
          </div>

          <h1 class="display-3 fw-bold mb-3 text-white" style="letter-spacing: -1px;">
            Research Conferences<br>Join our online events this 2026!
          </h1>

          <p class="lead text-secondary mb-5 mx-auto" style="max-width: 600px;">
            We enable you to achieve clarity and significant results on a large scale by
            linking tasks and workflows to the overarching objectives of the company.
          </p>

          <div class="d-flex justify-content-center gap-3 mb-5">
            <button class="btn btn-light rounded-pill px-4 py-2 fw-bold">Get Started</button>
            <button class="btn btn-dark-glass rounded-pill px-4 py-2 fw-bold text-white">How it Works</button>
          </div>

          <div class="dashboard-mockup mt-5">
            <div class="mockup-header d-flex align-items-center px-3 py-2">
              <div class="window-dot bg-danger me-1"></div>
              <div class="window-dot bg-warning me-1"></div>
              <div class="window-dot bg-success"></div>
            </div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
                 alt="Dashboard Interface"
                 class="img-fluid w-100"
                 style="opacity: 0.9;">
          </div>
        </div>

        <div class="row mt-5 pt-5 pb-5">
          <div class="col-12 text-center mb-5">
             <h2 class="text-white fw-bold">Upcoming Conferences</h2>
          </div>
          <div class="col-md-3 mb-4" *ngFor="let item of conferenceList">
            <div class="card h-100 bg-dark text-white border-secondary shadow-sm city-card">
              <img [src]="item.imageUrl" [alt]="item.location" class="card-img-top rounded-top"
                   style="height: 150px; object-fit: cover; opacity: 0.8;">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">{{ item.location }}</h5>
                <p class="card-text small text-secondary flex-grow-1">{{ item.details }}</p>
                <p class="mt-3 mb-0 text-info small"><strong>{{ item.category }}</strong></p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    /* Global Wrapper */
    .home-wrapper {
      background-color: #080808; /* Deep black/gray */
      min-height: 100vh;
      color: white;
      position: relative;
      overflow-x: hidden;
      padding-bottom: 50px;
    }

    /* Glassmorphism Badge */
    .glass-badge {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #ccc;
      backdrop-filter: blur(5px);
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .glass-badge:hover {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }

    /* Custom Buttons */
    .btn-light {
      background-color: #ffffff;
      color: #000;
      border: none;
    }
    .btn-dark-glass {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .btn-dark-glass:hover {
      background: rgba(255, 255, 255, 0.15);
    }

    /* Dashboard Mockup Style */
    .dashboard-mockup {
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px 20px 0 0;
      background: #111;
      overflow: hidden;
      box-shadow: 0 -10px 50px rgba(0,0,0,0.5);
      max-width: 900px;
      margin: 0 auto;
      transform: perspective(1000px) rotateX(2deg); /* Slight 3D tilt */
    }
    .mockup-header {
      background: #1a1a1a;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .window-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }

    /* Floating Icons */
    .floating-icon {
      position: absolute;
      z-index: 0;
      animation: float 6s ease-in-out infinite;
    }
    .icon-box {
      width: 60px;
      height: 60px;
      background: rgba(30, 30, 30, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      backdrop-filter: blur(4px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.3);
    }

    /* Icon Positions */
    .icon-pos-1 { top: 15%; left: 10%; animation-delay: 0s; }
    .icon-pos-2 { top: 25%; right: 15%; animation-delay: 1s; }
    .icon-pos-3 { top: 50%; left: 20%; animation-delay: 2s; }
    .icon-pos-4 { top: 40%; right: 5%; animation-delay: 1.5s; }
    .icon-pos-5 { top: 10%; left: 40%; animation-delay: 3s; }

    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(2deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }

    /* Conference Cards Dark Mode Overrides */
    .city-card {
      background-color: #1a1a1a !important;
      border: 1px solid #333;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .city-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important;
      border-color: #555;
    }
  `]
})
export class Home {
  conferenceList = [
    {
      location: 'France',
      details: 'The largest country in Western Europe, has long been a gateway between the northern and southern regions.',
      category: 'Architecture and Fine Arts',
      imageUrl: 'https://www.hoppa.com/_next/image?url=https%3A%2F%2Fcms.hoppa.com%2Fuploads%2Ftop_10_things_to_do_in_paris_france_362bd2b688.png%3Fv%3D1709643638537&w=3840&q=25'
    },
    {
      location: 'Seoul',
      details: "Korean Soul (formally Soul-t'ukpyste), Special City of Seoul, city and capital of South Korea.",
      category: 'Humanities and Arts',
      imageUrl: 'https://ik.imgkit.net/3vlqs5axxjf/external/ik-seo/http://images.ntmllc.com/v4/destination/South-Korea/Seoul/219740_SCN_Seoul_iStock521707831_ZC35CD/Seoul-Scenery.jpg?tr=w-656%2Ch-390%2Cfo-auto'
    },
    {
      location: 'San Francisco',
      details: 'It is a cultural and financial centre of the western United States and one of the country\'s most cosmopolitan cities.',
      category: 'Science and Technology',
      imageUrl: 'https://cdn.britannica.com/51/178051-050-3B786A55/San-Francisco.jpg?w=400&h=225&c=crop'
    },
    {
      location: 'Boston',
      details: 'Best known for its famous baked beans, Fenway Park, The Boston Marathon, and of course the bar from Cheers.',
      category: 'Engineering and Tech',
      imageUrl: 'https://www.travelandleisure.com/thmb/_aMbik8KZYsUKc_6_XNeAOzPi84=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/boston-massachusetts-BOSTONTG0221-719aef2eeb1c4929b6c839715e34a69e.jpg'
    }
  ];
}
