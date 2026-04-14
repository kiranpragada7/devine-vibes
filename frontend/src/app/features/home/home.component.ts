import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../shared/models/category.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  template: `
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-b from-[#FFD700] via-[#FFF2A8] to-[#FFD700] py-16 sm:py-24 lg:py-32 overflow-hidden animate-fadeIn animate-gradient-shift">
      <div class="absolute inset-0 pointer-events-none opacity-50 bg-[radial-gradient(circle_at_top_right,_rgba(199,154,42,0.08)_0%,_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(22,78,50,0.05)_0%,_transparent_40%)]"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Text Content -->
          <div class="lg:col-span-6 text-left animate-slideInLeft">
            <h2 class="text-brand-gold font-sans font-medium tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-6" style="animation-delay: 0.1s;">Welcome to Devine Vibes</h2>
            <h1 class="text-5xl sm:text-6xl lg:text-[5rem] font-serif font-bold text-brand-dark mb-8 leading-[1.1] tracking-tight" style="animation-delay: 0.2s;">
              Sacred Adornments <br/><span class="text-brand-green italic font-light">for Inner Peace</span>
            </h1>
            <p class="text-lg text-brand-text mb-10 max-w-lg font-sans font-light leading-relaxed" style="animation: none;">
              Discover our curated collection of authentic Rudraksha, Karungali, and spiritual accessories, meticulously designed to elevate your daily practice.
            </p>
            <div class="flex flex-col sm:flex-row items-start gap-4 animate-scaleIn" style="animation-delay: 0.4s;">
              <a routerLink="/products" class="px-8 py-4 bg-brand-green text-white font-sans font-medium text-sm tracking-widest uppercase hover:bg-brand-green-dark shadow-[0_4px_20px_rgba(31,122,85,0.3)] hover:shadow-[0_8px_30px_rgba(31,122,85,0.4)] hover:-translate-y-0.5 transition-all duration-300 rounded-sm inline-block hover:scale-105 animate-scale-pulse hover:animate-heart-beat">
                Explore Collection
              </a>
            </div>
          </div>

          <!-- Image -->
          <div class="lg:col-span-6 relative mt-16 lg:mt-0 animate-slideInRight">
            <div class="absolute inset-0 bg-brand-gold/10 rounded-full transform translate-x-12 -translate-y-12 blur-3xl w-full h-full animate-glow"></div>
            <div class="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] ring-1 ring-black/5 animate-bounceIn" style="animation-delay: 0.3s;">
              <img
                src="karungali.webp"
                alt="Spiritual Items" 
                referrerpolicy="no-referrer"
                class="w-full h-auto object-cover scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Premium Collection Banner -->
    <section class="relative bg-gradient-to-r from-[#FFD700] via-[#FFF2A8] to-[#FFD700] py-16 sm:py-24 lg:py-32 overflow-hidden animate-fadeIn animate-gradient-shift">
      <!-- Luxury overlay effects -->
      <div class="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_top_left,_rgba(199,154,42,0.15)_0%,_transparent_50%),radial-gradient(circle_at_bottom_right,_rgba(224,188,96,0.1)_0%,_transparent_50%)]"></div>
      
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <!-- Left Content -->
          <div class="text-left">
            <h3 class="text-brand-gold font-sans font-bold tracking-[0.4em] uppercase text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight drop-shadow-lg" style="animation-delay: 0.1s;">
              Karungali
            </h3>
            
            <div class="bg-brand-gold/20 border-2 border-brand-gold/40 rounded-lg px-6 py-4 mb-8 backdrop-blur-sm hover:border-brand-gold/60 transition-colors duration-300">
              <p class="text-black font-serif text-2xl font-semibold tracking-wide">Sacred Shield of Protection</p>
            </div>
            
            <div class="space-y-4 mb-10">
              <p class="text-gray-800 text-lg font-light leading-relaxed">
                Authentic Karungali Malas & Bracelets
              </p>
              <p class="text-brand-gold-light text-base font-medium flex items-center gap-2" style="animation-delay: 0.25s;">
                <mat-icon class="text-[20px]">verified_user</mat-icon>
                Govt. Certified
              </p>
            </div>
            
            <a routerLink="/products" [queryParams]="{category: 'karungali'}" class="inline-block px-8 py-4 bg-brand-gold text-brand-dark font-sans font-bold text-sm tracking-[0.2em] uppercase hover:bg-brand-gold-light shadow-[0_8px_25px_rgba(199,154,42,0.4)] hover:shadow-[0_12px_35px_rgba(199,154,42,0.6)] hover:scale-110 transition-all duration-300 rounded-full animate-scale-pulse hover:animate-heart-beat" style="animation-delay: 0.3s;">
              Shop Now
            </a>
          </div>
          
          <!-- Right Image -->
          <div class="relative mt-12 lg:mt-0 animate-slideInRight" style="animation-delay: 0.2s;">
            <div class="absolute inset-0 bg-gradient-to-t from-brand-gold/20 to-transparent rounded-3xl blur-2xl w-full h-full animate-expand-glow"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-[0_25px_75px_rgba(0,0,0,0.4)] ring-4 ring-brand-gold/30 hover:ring-brand-gold/60 transition-all duration-500 hover:scale-105 cursor-pointer group">
              <img
                src="karungali.webp"
                alt="Authentic Karungali Mala" 
                referrerpolicy="no-referrer"
                class="w-full h-auto object-cover animate-float-rotate group-hover:animate-spin-float"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/20 transition-all duration-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Value Proposition -->
    <section class="relative bg-gradient-to-r from-[#FFD700] via-[#FFF2A8] to-[#FFD700] py-16 sm:py-24 lg:py-32 overflow-hidden animate-fadeIn animate-gradient-shift">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div class="flex flex-col items-center gap-5 p-8 rounded-2xl hover:bg-brand-gray/50 transition-colors duration-500 stagger-item">
            <div class="flex-shrink-0 w-16 h-16 rounded-full bg-brand-green/5 flex items-center justify-center text-brand-green ring-1 ring-brand-green/20 hover:animate-bounce-continuous">
              <mat-icon class="text-[32px] w-[32px] h-[32px] animate-breathing">verified</mat-icon>
            </div>
            <div>
              <h3 class="text-xl font-serif font-semibold text-brand-dark mb-3">100% Authentic</h3>
              <p class="text-brand-text text-base font-light leading-relaxed">Every bead is lab-tested and certified for supreme authenticity and quality.</p>
            </div>
          </div>
          <div class="flex flex-col items-center gap-5 p-8 rounded-2xl hover:bg-brand-gray/50 transition-colors duration-500 stagger-item">
            <div class="flex-shrink-0 w-16 h-16 rounded-full bg-brand-green/5 flex items-center justify-center text-brand-green ring-1 ring-brand-green/20 hover:animate-bounce-continuous">
              <mat-icon class="text-[32px] w-[32px] h-[32px] animate-breathing">local_shipping</mat-icon>
            </div>
            <div>
              <h3 class="text-xl font-serif font-semibold text-brand-dark mb-3">Secure Shipping</h3>
              <p class="text-brand-text text-base font-light leading-relaxed">Carefully packaged in premium casing and shipped worldwide with precise tracking.</p>
            </div>
          </div>
          <div class="flex flex-col items-center gap-5 p-8 rounded-2xl hover:bg-brand-gray/50 transition-colors duration-500 stagger-item">
            <div class="flex-shrink-0 w-16 h-16 rounded-full bg-brand-green/5 flex items-center justify-center text-brand-green ring-1 ring-brand-green/20 hover:animate-bounce-continuous">
              <mat-icon class="text-[32px] w-[32px] h-[32px] animate-breathing">spa</mat-icon>
            </div>
            <div>
              <h3 class="text-xl font-serif font-semibold text-brand-dark mb-3">Sacred Energy</h3>
              <p class="text-brand-text text-base font-light leading-relaxed">All items are properly energized through ancient rituals before being dispatched.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Categories -->
    <section class="relative bg-gradient-to-r from-[#FFD700] via-[#FFF2A8] to-[#FFD700] py-16 sm:py-24 lg:py-32 overflow-hidden animate-fadeIn animate-gradient-shift">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16">
          <h4 class="text-brand-gold font-sans font-medium tracking-[0.2em] uppercase text-xs mb-3" style="animation-delay: 0.1s;">Our Core Collections</h4>
          <h2 class="text-4xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight" style="animation-delay: 0.2s;">Discover the Sacred</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          @for(cat of categories(); track cat.id) {
            <a routerLink="/products" [queryParams]="{category: cat.slug}" class="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl ring-1 ring-black/5 transition-all duration-500 stagger-item animate-scaleIn hover:-translate-y-1 hover:animate-rainbow-glow">
              <div class="aspect-[4/5] overflow-hidden bg-brand-gray relative">
                <div class="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                @if(cat.imageUrl) {
                  <img [src]="cat.imageUrl" [alt]="cat.name" referrerpolicy="no-referrer" class="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out"/>
                } @else {
                  <div class="w-full h-full bg-gradient-to-br from-brand-gold/30 to-brand-green/30"></div>
                }
                <div class="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20">
                  <h3 class="text-2xl font-serif text-white mb-2 tracking-wide">{{ cat.name }}</h3>
                  <p class="text-sm text-gray-200 font-light flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">Explore <mat-icon class="text-[16px]">arrow_forward</mat-icon></p>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Premium Rudraksha Banner -->
    <section class="relative bg-gradient-to-r from-[#FFD700] via-[#FFF2A8] to-[#FFD700] py-16 sm:py-24 lg:py-32 overflow-hidden animate-fadeIn animate-gradient-shift">
      <!-- Luxury overlay effects -->
      <div class="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_bottom_right,_rgba(199,154,42,0.15)_0%,_transparent_50%),radial-gradient(circle_at_top_left,_rgba(224,188,96,0.1)_0%,_transparent_50%)]"></div>
      
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <!-- Left Image -->
          <div class="relative mt-12 lg:mt-0 order-2 lg:order-1" style="animation-delay: 0.2s;">
            <div class="absolute inset-0 bg-gradient-to-b from-brand-gold/20 to-transparent rounded-3xl blur-2xl w-full h-full animate-expand-glow"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-[0_25px_75px_rgba(0,0,0,0.4)] ring-4 ring-brand-gold/30 hover:ring-brand-gold/60 transition-all duration-500 hover:scale-105 cursor-pointer group">
              <img
                src="rudraksha.webp"
                alt="Sacred Rudraksha Mala" 
                referrerpolicy="no-referrer"
                class="w-full h-auto object-cover animate-float-rotate group-hover:animate-spin-float"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/20 transition-all duration-300"></div>
            </div>
          </div>
          
          <!-- Right Content -->
          <div class="text-left order-1 lg:order-2" style="animation-delay: 0.1s;">
            <h3 class="text-brand-gold font-sans font-bold tracking-[0.4em] uppercase text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight drop-shadow-lg">
              Rudraksha
            </h3>
            
            <div class="bg-brand-green/20 border-2 border-brand-green/40 rounded-lg px-6 py-4 mb-8 backdrop-blur-sm hover:border-brand-green/60 transition-colors duration-300">
              <p class="text-brand-green-light font-serif text-2xl font-semibold tracking-wide">Divine Spiritual Power</p>
            </div>
            
            <div class="space-y-4 mb-10">
              <p class="text-black font-serif text-2xl font-semibold tracking-wide">
                Authentic Lab-Certified Rudraksha Beads
              </p>
              <p class="text-black font-serif text-2xl font-semibold tracking-wide">
                <mat-icon class="text-[20px]">verified_user</mat-icon>
                Energized & Blessed
              </p>
            </div>
            
            <a routerLink="/products" [queryParams]="{category: 'rudraksha'}" class="inline-block px-8 py-4 bg-brand-gold text-brand-dark font-sans font-bold text-sm tracking-[0.2em] uppercase hover:bg-brand-gold-light shadow-[0_8px_25px_rgba(199,154,42,0.4)] hover:shadow-[0_12px_35px_rgba(199,154,42,0.6)] hover:scale-110 transition-all duration-300 rounded-full animate-scale-pulse hover:animate-heart-beat" style="animation-delay: 0.3s;">
              Explore Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  private categoryService = inject(CategoryService);
  categories = signal<Category[]>([]);

  ngOnInit() {
    this.categoryService.getCategories().subscribe({
      next: (cats) => this.categories.set(cats)
    });
  }
}
