<template>
  <div class="group relative flex flex-col bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
    <!-- Wishlist Button -->
    <button 
      @click="wishlistStore.toggleWishlist(product)"
      class="absolute top-3 right-3 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground hover:bg-primary hover:text-primary-foreground focus:outline-none transition-colors"
      :class="wishlistStore.isInWishlist(product.id) ? 'text-primary' : ''"
      aria-label="Toggle Wishlist"
    >
      <HeartIcon :class="['w-4 h-4', wishlistStore.isInWishlist(product.id) ? 'fill-current' : '']" />
    </button>

    <!-- Condition Badge -->
    <span class="absolute top-3 left-3 z-10 px-2 py-1 text-[0.6rem] uppercase tracking-wider font-bold bg-accent text-accent-foreground rounded backdrop-blur-md opacity-90 shadow-sm">
      {{ product.condition }}
    </span>

    <NuxtLink :to="`/product/${product.id}`" class="relative w-full h-64 block flip-wrapper perspective-1000">
      <div class="w-full h-full transition-transform duration-700 preserve-3d flip-inner relative">
        <!-- Front -->
        <div class="absolute inset-0 backface-hidden w-full h-full">
          <img 
            :src="product.images[0]" 
            :alt="product.title" 
            class="w-full h-full object-cover"
          />
        </div>
        <!-- Back -->
        <div class="absolute inset-0 backface-hidden rotate-y-180 bg-background">
          <img 
            :src="product.images[1] || product.images[0]" 
            :alt="`${product.title} back view`" 
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </NuxtLink>

    <div class="p-4 flex flex-col flex-grow">
      <p class="text-[0.65rem] uppercase tracking-[0.2em] font-semibold text-primary mb-1">{{ product.brandName }}</p>
      
      <NuxtLink :to="`/product/${product.id}`" class="block">
        <h3 class="font-serif text-lg font-bold leading-tight line-clamp-2 text-foreground mb-2 group-hover:text-primary transition-colors">
          {{ product.title }}
        </h3>
      </NuxtLink>
      
      <div class="mt-auto pt-4 flex items-center justify-between">
        <div class="flex flex-col">
          <span v-if="product.originalPrice" class="text-xs line-through text-foreground/50">₱{{ product.originalPrice.toLocaleString() }}</span>
          <span class="font-bold text-foreground font-sans">₱{{ product.price.toLocaleString() }}</span>
        </div>
        
        <button 
          @click="cartStore.addToCart(product)"
          :disabled="product.stockStatus === 0"
          class="flex items-center justify-center p-2 rounded bg-secondary/80 text-secondary-foreground hover:bg-secondary focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Add to cart"
        >
          <ShoppingCartIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HeartIcon, ShoppingCartIcon } from 'lucide-vue-next'
import { useWishlistStore } from '~/stores/wishlist'
import { useCartStore } from '~/stores/cart'
import type { Product } from '~/stores/products'

defineProps<{
  product: Product
}>()

const wishlistStore = useWishlistStore()
const cartStore = useCartStore()
</script>
