<template>
  <div class="container mx-auto px-4 py-8 md:py-12">
    <h1 class="font-serif text-4xl mb-8 font-bold text-foreground">Your Basket</h1>

    <div v-if="cartStore.cartItems.length > 0" class="flex flex-col lg:flex-row gap-8 lg:gap-12">
      <!-- Cart Items -->
      <div class="flex-grow space-y-6">
        <div v-for="item in cartStore.cartItems" :key="item.product.id" class="flex gap-4 p-4 border border-border bg-card rounded-lg shadow-sm" v-motion="{ initial: { opacity: 0, scale: 0.98 }, enter: { opacity: 1, scale: 1 } }">
          <NuxtLink :to="`/product/${item.product.id}`" class="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-background rounded-md overflow-hidden">
            <img :src="item.product.images[0]" :alt="item.product.title" class="w-full h-full object-cover">
          </NuxtLink>
          
          <div class="flex flex-col flex-grow py-1">
            <div class="flex justify-between items-start mb-2">
              <div>
                <p class="text-xs uppercase tracking-widest text-primary font-bold mb-1">{{ item.product.brandName }}</p>
                <NuxtLink :to="`/product/${item.product.id}`">
                  <h3 class="font-serif text-lg font-bold text-foreground leading-tight line-clamp-2 hover:text-primary transition-colors">{{ item.product.title }}</h3>
                </NuxtLink>
              </div>
              <button @click="cartStore.removeFromCart(item.product.id)" class="text-foreground/40 hover:text-destructive transition-colors p-1" aria-label="Remove item">
                <Trash2Icon class="w-5 h-5" />
              </button>
            </div>
            
            <p class="text-xs text-foreground/60 mb-2 font-mono bg-background px-2 py-0.5 inline-block rounded border border-border mt-1">Size: {{ item.product.size }} | Cond: {{ item.product.condition }}</p>
            
            <div class="mt-auto flex justify-between items-end">
              <span class="text-sm border border-border px-3 py-1 bg-background rounded text-foreground/70 font-bold uppercase tracking-widest shadow-inner">Qty: 1</span>
              <span class="font-bold text-lg font-sans">₱{{ item.product.price.toLocaleString() }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="w-full lg:w-80 flex-shrink-0" v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0 } }">
        <div class="bg-card border border-border rounded-lg p-6 shadow-md sticky top-24">
          <h2 class="font-serif text-xl font-bold mb-6 pb-4 border-b border-border">Order Summary</h2>
          
          <div class="space-y-3 text-sm mb-6 pb-6 border-b border-border">
            <div class="flex justify-between">
              <span class="text-foreground/70 uppercase tracking-widest text-xs font-bold">Subtotal</span>
              <span class="font-bold font-sans">₱{{ cartStore.totalAmount.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-foreground/70 uppercase tracking-widest text-xs font-bold">Shipping</span>
              <span class="text-foreground/70 italic">Calculated at checkout</span>
            </div>
          </div>
          
          <div class="flex justify-between items-center mb-8">
            <span class="font-serif font-bold text-lg text-foreground">Total</span>
            <span class="font-bold text-2xl text-primary font-sans">₱{{ cartStore.totalAmount.toLocaleString() }}</span>
          </div>
          
          <NuxtLink to="/checkout" class="w-full block text-center bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded font-bold uppercase tracking-widest text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 border border-primary/20">
            Proceed to Checkout
          </NuxtLink>
          
          <div class="mt-4 flex items-center justify-center gap-2 text-xs text-foreground/50">
            <ShieldCheckIcon class="w-4 h-4" /> Secure Checkout
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20 bg-card rounded-lg border border-border border-dashed shadow-sm flex flex-col items-center">
      <div class="w-20 h-20 bg-background rounded-full flex items-center justify-center border border-border mb-6">
        <ShoppingCartIcon class="w-10 h-10 text-foreground/20" />
      </div>
      <h2 class="text-2xl font-serif text-foreground/70 font-bold mb-2">Your basket is empty</h2>
      <p class="text-foreground/50 mb-8 max-w-sm leading-relaxed">Looks like you haven't found any treasures yet. Start exploring our latest vintage arrivals.</p>
      <NuxtLink to="/shop" class="bg-foreground text-background hover:bg-primary hover:text-primary-foreground py-3 px-8 rounded font-bold uppercase tracking-widest text-sm transition-all shadow-md">
        Continue Treasure Hunting
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { Trash2Icon, ShieldCheckIcon, ShoppingCartIcon } from 'lucide-vue-next'

const cartStore = useCartStore()
</script>
