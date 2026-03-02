<template>
  <header class="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">
    <div class="container mx-auto px-4 py-4 flex items-center justify-between">
      
      <!-- Logo -->
      <NuxtLink to="/" class="flex flex-col">
        <span class="font-serif text-2xl font-bold tracking-tight text-primary">Cozy Thrift Shop</span>
        <span class="text-[0.65rem] tracking-widest uppercase text-foreground/70 font-sans">Curated Vintage Finds</span>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-6 font-medium text-sm tracking-wide lowercase text-foreground/80">
        <NuxtLink to="/shop?category=Women" class="hover:text-primary transition-colors">Women</NuxtLink>
        <NuxtLink to="/shop?category=Men" class="hover:text-primary transition-colors">Men</NuxtLink>
        <NuxtLink to="/shop?category=Kids" class="hover:text-primary transition-colors">Kids</NuxtLink>
        <NuxtLink to="/shop?category=Vintage" class="hover:text-primary transition-colors">Vintage</NuxtLink>
        <NuxtLink to="/shop?category=Home" class="hover:text-primary transition-colors">Home</NuxtLink>
      </nav>

      <!-- Search & Icons -->
      <div class="flex items-center gap-4">
        <form @submit.prevent="submitSearch" class="hidden sm:flex relative items-center group">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search rare finds..." 
            class="pl-3 pr-8 py-1.5 w-48 text-sm focus:w-64 transition-all duration-300 rounded-md border border-border bg-card/50 focus:bg-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
          />
          <button type="submit" class="absolute right-2 text-foreground/50 hover:text-primary">
            <SearchIcon class="w-4 h-4" />
          </button>
        </form>

        <NuxtLink to="/wishlist" class="relative hover:text-primary transition-colors text-foreground">
          <HeartIcon class="w-5 h-5" />
          <span v-if="wishlistStore.wishlistCount > 0" class="absolute -top-1.5 -right-1.5 bg-secondary text-secondary-foreground text-[0.6rem] font-bold w-4 h-4 flex items-center justify-center rounded-full">{{ wishlistStore.wishlistCount }}</span>
        </NuxtLink>

        <NuxtLink to="/cart" class="relative hover:text-primary transition-colors text-foreground">
          <ShoppingBagIcon class="w-5 h-5" />
          <span v-if="cartStore.cartCount > 0" class="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[0.6rem] font-bold w-4 h-4 flex items-center justify-center rounded-full">{{ cartStore.cartCount }}</span>
        </NuxtLink>
        
        <!-- Mobile menu button -->
        <button class="md:hidden ml-2 text-foreground hover:text-primary focus:outline-none">
          <MenuIcon class="w-6 h-6" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { SearchIcon, HeartIcon, ShoppingBagIcon, MenuIcon } from 'lucide-vue-next'
import { useCartStore } from '~/stores/cart'
import { useWishlistStore } from '~/stores/wishlist'

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const router = useRouter()
const searchQuery = ref('')

const submitSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/shop', query: { q: searchQuery.value } })
    searchQuery.value = ''
  }
}
</script>
