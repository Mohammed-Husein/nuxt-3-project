<script lang="ts" setup>
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSEO } from '~/composables/useSEO';
const { $dir: dir, $isRTL: isRTL } = useNuxtApp();

useSEO({
  title: 'Home - Developer Test',
  description: 'Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!',
});

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
  
  nextTick(() => {
    gsap.utils.toArray(".animate-on-scroll").forEach((element: any) => {
      gsap.from(element, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });
  });
});
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="animate-on-scroll relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden" dir="ltr">
      <div class="absolute inset-0">
        <img src="~/assets/images/Header.jpg" alt="Electronics Sale" class="w-full h-full object-contain" />
        <div class="absolute inset-0 bg-opacity-20"></div>
      </div>
      <div class="relative z-10 container mx-auto  xl:px-0 h-full flex items-center">
        <div class="max-w-lg">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-3 md:mb-4 leading-tight">SALE</h1>
          <p class="text-base sm:text-lg md:text-xl font-bold text-black mb-4 md:mb-8 leading-relaxed">ACCESS A LIMITED SELECTION<br>WITH UP TO 70% OFF</p>
          <button class="shop-now-btn bg-black text-white px-4 sm:px-6 md:px-8 py-2 md:py-3 text-sm sm:text-base md:text-lg font-medium hover:bg-gray-800 transition-colors duration-300 flex items-center gap-2 md:gap-3 group relative">
            SHOP NOW
            <svg class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
    
    <!-- Jewelry Section -->
    <section class="animate-on-scroll relative w-full h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden mt-5">
      <div class="absolute inset-0 bg-black">
        <img src="/assets/images/Jewelry.jpg" alt="Jewelry Collection" class="w-full h-full object-contain" />
      </div>
      <div class="relative z-10 container mx-auto px-4 xl:px-0 h-full flex items-center">
        <div class=" see-more-btn absolute bottom-8 left-8">
          <button class="bg-white text-black px-8 py-3 text-sm font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center gap-3 group">
            SEE MORE
            <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
    
  <special-offer/>

  <section class="animate-on-scroll relative w-full h-[600px] md:h-[600px] lg:h-[600px] overflow-hidden">
         <div class="absolute inset-0 ">
        <img src="/assets/images/Untitled-1.jpg" alt="image" class="w-full h-full object-contain" />
      </div>
  </section>


   <new-arrivals />

  <!-- Membership Section -->
  <section class="animate-on-scroll relative bg-yellow-400 py-16 mt-5" dir="ltr">
    <div class="container mx-auto px-4 xl:px-0">
      <div class="flex flex-col md:flex-row items-center justify-between">
        <div class="text-center md:text-left mb-6 md:mb-0">
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-black">
            BECOME A MEMBER & GET 15% OFF
          </h2>
        </div>
        <div class="flex-shrink-0">
          <button @click="$router.push('/sign-up')" class="  bg-black text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors duration-300 flex items-center gap-3 group">
            SIGN UP FOR FREE
            <svg class="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>

 
  </div>
</template>

<style scoped>
.sinup-btn::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  right: -4px;
  bottom: -4px;
  border: 2px solid #000;
  z-index: -1;
}
.shop-now-btn::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  right: -4px;
  bottom: -4px;
  border: 2px solid #000;
  z-index: -1;
}
.see-more-btn::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4px;
  right: -4px;
  bottom: -4px;
  border: 2px solid #eee;
  z-index: -1;
}
</style>
