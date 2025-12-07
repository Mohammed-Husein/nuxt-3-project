<template>
  <footer class="bg-black text-white py-16" dir="ltr">
    <div class="container mx-auto px-4 xl:px-0">
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <!-- Logo and Social Media -->
        <div class="flex flex-col items-center ">
        
          <img 
            src="/icons/app-icons/DEVELOPER TEST - Logo.png" 
            alt="Developer Test Logo" 
            class="h-30 w-40"
          />
        
          <h2 class="text-xl font-weight-400">DEVELOPER TEST</h2>
          
          <!-- Social Media Icons -->
          <div class="flex gap-2">
            <a href="https://www.instagram.com/m_000_hussein?igsh=a2VlYzNhcTN1ZDFl" class="hover:opacity-80 transition-opacity duration-300">
              <img src="/icons/app-icons/Twitter - Gold.png" alt="Twitter" class="w-10 h-10">
            </a>
            
            <a href="https://www.instagram.com/m_000_hussein?igsh=a2VlYzNhcTN1ZDFl" class="hover:opacity-80 transition-opacity duration-300">
              <img src="/icons/app-icons/instagram_Gold.png" alt="Instagram" class="w-10 h-10">
            </a>
            
            <a href="https://www.instagram.com/m_000_hussein?igsh=a2VlYzNhcTN1ZDFl" class="hover:opacity-80 transition-opacity duration-300">
              <img src="/icons/app-icons/Youtube - Gold.png" alt="YouTube" class="w-10 h-10">
            </a>
            
            <a href="https://www.facebook.com/share/1BxHUZVaLK/" class="hover:opacity-80 transition-opacity duration-300">
              <img src="/icons/app-icons/facebook_Gold.png" alt="Facebook" class="w-10 h-10">
            </a>
          </div>
        </div>

        <!-- Navigation Links -->
        <div class="mt-4">
          <ul class="flex flex-col gap-4 ">
            <li><a href="/" class="text-gray-300 hover:text-white transition-colors duration-300">Home</a></li>
            <li><a href="/about" class="text-gray-300 hover:text-white transition-colors duration-300">About us</a></li>
            <li><a href="/media" class="text-gray-300 hover:text-white transition-colors duration-300">Media center</a></li>
            <li><a href="/contact" class="text-gray-300 hover:text-white transition-colors duration-300">Contact Us</a></li>
          </ul>
        </div>

        <!-- Categories -->
        <div class="mt-4">
          <ul class="flex flex-col gap-4 ">
            <li><a href="/electronics" class="text-gray-300 hover:text-white transition-colors duration-300">Electronics</a></li>
            <li><a href="/jewelry" class="text-gray-300 hover:text-white transition-colors duration-300">Jewelry</a></li>
            <li><a href="/men-clothing" class="text-gray-300 hover:text-white transition-colors duration-300">Men Clothing</a></li>
            <li><a href="/women-clothing" class="text-gray-300 hover:text-white transition-colors duration-300">Women Clothing</a></li>
          </ul>
        </div>

        <!-- Contact Information -->
        <div class="mt-4">
          <h3 class="text-xl font-semibold mb-3">Contact us</h3>
          <div class="flex flex-col gap-2">
            <p class="text-gray-300">+971 00 000 0000</p>
            <p class="text-gray-300">+971 0 000 0000</p>
            <p class="text-gray-300">info@sample.com</p>
          </div>
        </div>
      </div>
    <v-divider />

      <!-- Copyright -->
      <div class="border-t border-gray-800 pt-8">
        <p class="text-center text-white">
          © Developer Test 2024. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
</style>
