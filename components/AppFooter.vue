<template>
  <footer class="bg-card text-card-foreground py-12 border-t border-border mt-auto font-sans">
    <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
      <!-- About -->
      <div>
        <h4 class="font-serif text-xl mb-4 font-bold text-primary tracking-wide">Cozy Thrift Shop</h4>
        <p class="text-sm opacity-80 leading-relaxed max-w-xs">
          Curated vintage clothing, accessories, and home decor. Sustainable fashion with a warm rustic, handmade vibe.
        </p>
      </div>

      <!-- Shop -->
      <div>
        <h4 class="font-serif text-lg mb-4 text-foreground/90 uppercase tracking-wider text-sm font-semibold">Shop</h4>
        <ul class="space-y-2 text-sm opacity-80 text-foreground/80 lowercase tracking-wide">
          <li><NuxtLink to="/shop?category=Women" class="hover:text-primary transition-colors hover:underline">Women</NuxtLink></li>
          <li><NuxtLink to="/shop?category=Men" class="hover:text-primary transition-colors hover:underline">Men</NuxtLink></li>
          <li><NuxtLink to="/shop?category=Kids" class="hover:text-primary transition-colors hover:underline">Kids</NuxtLink></li>
          <li><NuxtLink to="/shop?category=Vintage" class="hover:text-primary transition-colors hover:underline">Vintage Collectibles</NuxtLink></li>
        </ul>
      </div>

      <!-- Support -->
      <div>
        <h4 class="font-serif text-lg mb-4 text-foreground/90 uppercase tracking-wider text-sm font-semibold">Support</h4>
        <ul class="space-y-2 text-sm opacity-80">
          <li><NuxtLink to="/faq" class="hover:text-primary transition-colors hover:underline">FAQ</NuxtLink></li>
          <li><NuxtLink to="/shipping" class="hover:text-primary transition-colors hover:underline">Shipping & Returns</NuxtLink></li>
          <li><NuxtLink to="/size-guide" class="hover:text-primary transition-colors hover:underline">Size Guide</NuxtLink></li>
          <li><NuxtLink to="/condition-grading" class="hover:text-primary transition-colors hover:underline">Condition Grading</NuxtLink></li>
        </ul>
      </div>

      <!-- Currency / Location -->
      <div>
        <h4 class="font-serif text-lg mb-4 text-foreground/90 uppercase tracking-wider text-sm font-semibold">Preferences</h4>
        <div class="space-y-4">
          <div class="flex items-center gap-2 text-sm text-foreground/80 opacity-90 border border-border px-3 py-1.5 rounded-md inline-flex w-32 justify-between cursor-pointer hover:border-primary">
            <span>PHP (₱)</span>
            <ChevronDownIcon class="w-4 h-4 opacity-70" />
          </div>
          <div class="flex items-center gap-2 text-sm text-foreground/80 opacity-90 border border-border px-3 py-1.5 rounded-md inline-flex w-32 justify-between cursor-pointer hover:border-primary">
            <span>English</span>
            <ChevronDownIcon class="w-4 h-4 opacity-70" />
          </div>
        </div>
      </div>
    </div>
    
    <!-- Bottom line -->
    <div class="border-t border-border pt-6 text-center text-xs opacity-60 flex flex-col items-center">
      <p>&copy; 2026 Cozy Thrift Shop. All rights reserved. Sustainable Fashion.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ChevronDownIcon } from 'lucide-vue-next'
</script>
