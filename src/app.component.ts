
import { Component, signal, computed, HostListener } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  features: string[];
  image: string;
  // Dynamic Styles
  titleGradient: string; 
  // Backgrounds for the two states
  bgNormal: string; 
  bgDetails: string;
  accentColor: string; 
  rating: string; 
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './app.component.html',
  styleUrls: []
})
export class AppComponent {
  // --- Data ---
  products: Product[] = [
    {
      id: "01",
      name: "Devil Mode",
      tagline: "Unrestricted Area",
      price: "Contact by Izana",
      description: "This version has no safety filters. It can generate stories, answers, and data without any ethical boundaries. Useful for stress-testing security systems.",
      features: ["No Filters", "Limited Access", "Raw Data", "Uncensored"],
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjAKyCpL9Qmtj-6b0Nfmahuim889_Bg0t2aa9eKmM2IdZ1YcYFX0mXpoYzCBUTaELOVeQ&usqp=CAU", // Dark red/black evil AI face
      titleGradient: "from-[#FF0000] to-[#500000]", 
      bgNormal: "radial-gradient(circle at 40% 50%, #1a0505 0%, #000000 100%)",
      bgDetails: "linear-gradient(135deg, #000000 0%, #300000 60%, #000000 100%)",
      accentColor: "#FF0000",
      rating: "High Risk"
    },
    {
      id: "02",
      name: "God Mode",
      tagline: "All Knowing",
      price: "Contact Izana",
      description: "Connects to every available database simultaneously. God Mode allows you to control networks and predict future outcomes with near-perfect accuracy.",
      features: ["Admin Control", "Prediction", "Full Network", "Zero Latency"],
      image: "data:image/png;base64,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", // Female portrait/calm
      titleGradient: "from-[#FFFFFF] to-[#FFD700]", 
      // Improved blending: Smoother transition from deep gold to dark
      bgNormal: "radial-gradient(circle at 60% 40%, #8a7800 0%, #292400 50%, #000000 100%)",
      bgDetails: "linear-gradient(135deg, #000000 0%, #5c5000 50%, #000000 100%)",
      accentColor: "#FFD700",
      rating: "Maximum"
    },
    {
      id: "03",
      name: "Video Call Mode",
      tagline: "Live Interaction",
      price: "Contact by Izana",
      description: "Engage in real-time video conversations with advanced AI avatars. Experience seamless emotion recognition and face-to-face communication.",
      features: ["HD Video", "Emotion AI", "Face-to-Face", "Live Sync"],
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl5-n7EsxSrp_KwjgOMlzlpgzarAvR_UCxVA&s", // Tech/Communication vibe
      titleGradient: "from-[#00FFFF] to-[#008080]",
      bgNormal: "radial-gradient(circle at 50% 50%, #004d4d 0%, #000000 100%)",
      bgDetails: "linear-gradient(135deg, #000000 0%, #006666 50%, #000000 100%)",
      accentColor: "#00FFFF",
      rating: "Interactive"
    },
    {
      id: "04",
      name: "Architect Mode",
      tagline: "Website Builder",
      price: "Contact by Izana",
      description: "Designed for developers and creators. The Architect can write complex software, build virtual worlds, and simulate entire economic systems instantly.",
      features: ["Code Generation", "Simulation", "3D Modeling", "Auto-Build"],
      image: "data:image/jpeg;base64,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", // Person looking creative
      titleGradient: "from-[#AEBC24] to-[#FFFFFF]",
      bgNormal: "radial-gradient(circle at 30% 70%, #2B2C2F 0%, #000000 100%)",
      bgDetails: "linear-gradient(135deg, #000000 0%, #2B2C2F 70%, #000000 100%)",
      accentColor: "#AEBC24",
      rating: "Creative"
    }
  ];

  // --- State Signals ---
  currentIndex = signal(0);
  isDetailsOpen = signal(false); 
  
  // --- Computed ---
  currentProduct = computed(() => this.products[this.currentIndex()]);
  
  prevIndex = computed(() => (this.currentIndex() - 1 + this.products.length) % this.products.length);
  nextIndex = computed(() => (this.currentIndex() + 1) % this.products.length);

  // --- Actions ---
  
  next() {
    this.handleSwitch(() => this.currentIndex.update(i => (i + 1) % this.products.length));
  }

  prev() {
    this.handleSwitch(() => this.currentIndex.update(i => (i - 1 + this.products.length) % this.products.length));
  }

  private handleSwitch(action: () => void) {
    this.isDetailsOpen.set(false);
    action();
  }

  toggleDetails() {
    this.isDetailsOpen.update(v => !v);
  }

  // --- Navigation Logic ---
  
  private lastScrollTime = 0;
  private scrollCooldown = 800; 

  @HostListener('window:wheel', ['$event'])
  onWheel(event: WheelEvent) {
    const now = Date.now();
    if (now - this.lastScrollTime < this.scrollCooldown) return;

    if (Math.abs(event.deltaY) > 20) {
      if (event.deltaY > 0) this.next();
      else this.prev();
      this.lastScrollTime = now;
    }
  }

  private touchStartX = 0;

  @HostListener('window:touchstart', ['$event'])
  onTouchStart(e: TouchEvent) {
    this.touchStartX = e.changedTouches[0].screenX;
  }

  @HostListener('window:touchend', ['$event'])
  onTouchEnd(e: TouchEvent) {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - this.touchStartX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff < 0) this.next();
      else this.prev();
    }
  }
}
