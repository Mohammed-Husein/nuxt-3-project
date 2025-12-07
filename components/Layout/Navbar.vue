<script lang="ts" setup>
  import Links from "@/components/navigation/navbar";
  import { useCartsStore } from '@/pages/carts/cart';
import { useI18n } from '~/composables/useI18n'
import { useToast } from "~/composables/useToast";
import { useAuth } from "~/composables/useAuth";
  const toast = useToast();
  const route = useRoute();
  const { t } = useI18n();
  const { isLoggedIn, LogOut } = useAuth();
  
  const cartStore = useCartsStore();
  const { cartCount } = storeToRefs(cartStore);

  const isActiveLink = (path: string) => {
    if (route.path === path || (route.path.startsWith(path) && path !== "/")) {
      return true;
    }
    return false;
  };

  const emit = defineEmits<{
    (e: "open-login"): void;
  }>();

  const handleOpenLogin = () => {
    emit("open-login");
  };

  // const { LogOut } = useAuth();

  const handleLogout = () => {
    LogOut();
    toast.success("تم تسجيل الخروج بنجاح");
  };

  // Small screens menu
  const isOpen = ref(false);
</script>
<template>
  <header class="sticky top-0 z-50 bg-white shadow-sm ">
    <!-- Top Bar -->
    <div class="bg-white py-2 border-b border-gray-100">
      <div class=" mx-7 px-6 xl:px-0 mt-3">
        <div class="flex justify-end items-center text-sm">
          <!-- Top Navigation Links with Language Switcher -->
          <div class="hidden md:flex gap-6 items-center">
            <NuxtLink
              v-for="link in Links"
              :key="link.path"
              :to="link.path"
              v-show="link.path !== '/my-bookings' || isLoggedIn"
              :class="[
                'transition hover:text-gray-600',
                isActiveLink(link.path) ? 'text-black font-medium' : 'text-gray-700',
              ]"
            >
              {{ t(link.title) }}
            </NuxtLink>
            
            <!-- Language Switcher -->
            <LayoutLangsMenu />
          </div>
        </div>
      </div>
    </div>

    <!-- Main Navbar -->
    <div class="bg-white py-4">
      <div class=" mx-7  xl:px-0 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <NuxtLink to="/">
            <img
              src="/icons/app-icons/DEVELOPER TEST - Logo Black.png"
              class="h-20 w-auto"
              alt="Logo"
            />
          </NuxtLink>
        </div>

        <!-- Main Categories (Desktop) -->
        <div class="hidden lg:flex gap-8 text-lg font-medium">
          <NuxtLink to="/electronics" class="hover:text-gray-600 transition">
            ELECTRONICS
          </NuxtLink>
          <NuxtLink to="/jewelry" class="hover:text-gray-600 transition">
            JEWELRY
          </NuxtLink>
          <NuxtLink to="/men-clothing" class="hover:text-gray-600 transition">
            MEN CLOTHING
          </NuxtLink>
          <NuxtLink to="/women-clothing" class="hover:text-gray-600 transition">
            WOMEN CLOTHING
          </NuxtLink>
        </div>

        <!-- Search & Icons (Desktop) -->
        <div class="hidden lg:flex items-center gap-4">
          <!-- Search -->
          <div class="relative">
            <input
              type="text"
              placeholder="Search"
              style="background-color: #eee;"
              class="bg-gray px-4 py-2 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 w-64 border-0"
            />
            <img src="/icons/app-icons/Search Mouve.png" class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5" alt="Search" />
          </div>
          
          <!-- User Actions -->
          <div class="flex items-center gap-3">
            <!-- User Icon -->
            <button v-if="!isLoggedIn" @click="handleOpenLogin" class="p-2 hover:bg-gray-100 rounded-full transition">
              <img src="/icons/app-icons/Login.png" class="w-6 h-6" alt="Login" />
            </button>
            
            <div v-if="isLoggedIn">
              <v-menu>
                <template v-slot:activator="{ props }">
                  <button v-bind="props" class="p-2 hover:bg-gray-100 rounded-full transition">
                    <img src="/icons/app-icons/Login.png" class="w-6 h-6" alt="Profile" />
                  </button>
                </template>
                <v-list>
                  <v-list-item @click="navigateTo('/profile')">
                    <template v-slot:append>
                      <IconsTabler name="user" size="20" />
                    </template>
                    <v-list-item-title>{{ t("nav.profile") }}</v-list-item-title>
                  </v-list-item>
                  <v-divider />
                  <v-list-item @click="handleLogout">
                    <template v-slot:append>
                      <IconsTabler name="logout" size="20" />
                    </template>
                    <v-list-item-title>{{ t("nav.logout") }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
            
            <!-- Heart Icon -->
            <button class="p-2 hover:bg-gray-100 rounded-full transition">
              <img src="/icons/app-icons/heart_11613265.png" class="w-6 h-6" alt="Wishlist" />
            </button>
            
            <!-- Shopping Bag -->
            <button @click="navigateTo('/carts')" class="p-2 hover:bg-gray-100 rounded-full transition relative">
              <img src="/icons/app-icons/Cart.png" class="w-6 h-6" alt="Cart" />
              <span v-if="cartCount > 0" class="absolute -top-1 -right-1 bg-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {{ cartCount }}
              </span>
            </button>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <div class="lg:hidden">
          <button @click="isOpen = !isOpen" class="p-2">
            <IconsTabler name="menu2" size="28" v-if="!isOpen" />
            <IconsTabler name="x" size="28" v-else />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide-fade">
      <div v-if="isOpen" class="lg:hidden bg-white border-t border-gray-100 px-6 py-4">
        <!-- Top Links -->
        <div class="mb-4">
          <h3 class="text-sm font-medium text-gray-500 mb-2">Navigation</h3>
          <div class="flex flex-col gap-2">
            <NuxtLink
              v-for="link in Links"
              :key="link.path"
              :to="link.path"
              v-show="link.path !== '/my-bookings' || isLoggedIn"
              @click="isOpen = false"
              :class="[
                'py-2 transition',
                isActiveLink(link.path) ? 'text-black font-medium' : 'text-gray-700',
              ]"
            >
              {{ t(link.title) }}
            </NuxtLink>
          </div>
        </div>

        <!-- Categories -->
        <div class="mb-4">
          <h3 class="text-sm font-medium text-gray-500 mb-2">Categories</h3>
          <div class="flex flex-col gap-2">
            <NuxtLink to="/electronics" @click="isOpen = false" class="py-2 text-gray-700">
              ELECTRONICS
            </NuxtLink>
            <NuxtLink to="/jewelry" @click="isOpen = false" class="py-2 text-gray-700">
              JEWELRY
            </NuxtLink>
            <NuxtLink to="/men-clothing" @click="isOpen = false" class="py-2 text-gray-700">
              MEN CLOTHING
            </NuxtLink>
            <NuxtLink to="/women-clothing" @click="isOpen = false" class="py-2 text-gray-700">
              WOMEN CLOTHING
            </NuxtLink>
          </div>
        </div>

        <!-- Search -->
          <div class="relative">
            <input
              type="text"
              placeholder="Search"
              style="background-color: #eee;"
              class="bg-gray px-4 py-2 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 w-82 border-0 mb-2"
            />
            <img src="/icons/app-icons/Search Mouve.png" class="absolute right-1 top-1/2 transform -translate-y-1/2 w-5 h-5" alt="Search" />
          </div>

        <!-- Language Switcher -->
        <div class="mb-4">
          <LayoutLangsMenu />
        </div>

        <!-- User Actions -->
        <div class="flex gap-4 pt-4 border-t border-gray-100">
          <button v-if="!isLoggedIn" @click="() => { handleOpenLogin(); isOpen = false; }" class="flex items-center gap-2 text-gray-700">
            <img src="/icons/app-icons/Login.png" class="w-5 h-5" alt="Login" />
          </button>
          
          <div v-if="isLoggedIn" class="flex flex-col gap-2 w-full">
            <button @click="() => { navigateTo('/profile'); isOpen = false; }" class="flex items-center gap-2 text-gray-700 py-2">
              <img src="/icons/app-icons/Login.png" class="w-5 h-5" alt="Profile" />
              <span>{{ t("nav.profile") }}</span>
            </button>
            <button @click="() => { handleLogout(); isOpen = false; }" class="flex items-center gap-2 text-red-600 py-2">
              <IconsTabler name="logout" size="20" />
              <span>{{ t("nav.logout") }}</span>
            </button>
          </div>
          
          <button class="flex items-center gap-2 text-gray-700">
            <img src="/icons/app-icons/heart_11613265.png" class="w-5 h-5" alt="Wishlist" />
          </button>
          
          <button @click="() => { navigateTo('/carts'); isOpen = false; }" class="flex items-center gap-2 text-gray-700 relative">
            <img src="/icons/app-icons/Cart.png" class="w-5 h-5" alt="Cart" />
            <span v-if="cartCount > 0" class="absolute -top-1 left-3 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {{ cartCount }}
            </span>
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style>
  .slide-fade-enter-active,
  .slide-fade-leave-active {
    transition: all 0.25s ease;
  }

  .slide-fade-enter-from,
  .slide-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
</style>
