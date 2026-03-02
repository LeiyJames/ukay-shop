<template>
  <div class="container mx-auto px-4 py-8 md:py-12">
    <h1 class="font-serif text-4xl mb-8 font-bold text-foreground">Your Wishlist</h1>
    
    <div v-if="wishlistStore.wishlistCount > 0">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="(product, idx) in wishlistStore.wishlistItems" 
          :key="product.id" 
          :product="product"
          v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: idx * 50 } } }"
        />
      </div>
    </div>
    
    <div v-else class="text-center py-20 bg-card rounded-lg border border-border border-dashed shadow-sm flex flex-col items-center">
      <div class="w-20 h-20 bg-background rounded-full flex items-center justify-center border border-border mb-6">
        <HeartIcon class="w-10 h-10 text-foreground/20" />
      </div>
      <h2 class="text-2xl font-serif text-foreground/70 font-bold mb-2">No favorites yet</h2>
      <p class="text-foreground/50 mb-8 max-w-sm leading-relaxed">Keep finding pieces you love and save them here. Your curated collection awaits.</p>
      <NuxtLink to="/shop" class="bg-foreground text-background hover:bg-primary hover:text-primary-foreground py-3 px-8 rounded font-bold uppercase tracking-widest text-sm transition-all shadow-md">
        Explore Collection
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HeartIcon } from 'lucide-vue-next'
import { useWishlistStore } from '~/stores/wishlist'
import ProductCard from '~/components/ProductCard.vue'

const wishlistStore = useWishlistStore()
</script>
