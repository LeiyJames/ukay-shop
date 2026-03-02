<template>
  <div class="container mx-auto px-4 py-20 min-h-[70vh] flex items-center justify-center">
    <div class="bg-card border border-border rounded-xl p-8 md:p-12 max-w-2xl w-full text-center shadow-lg relative overflow-hidden" v-motion="{ initial: { opacity: 0, scale: 0.9 }, enter: { opacity: 1, scale: 1, transition: { duration: 500, type: 'spring' } } }">
      
      <!-- Decorative background pattern -->
      <div class="absolute inset-0 opacity-5 pointer-events-none bg-repeat"></div>

      <div class="relative z-10 flex flex-col items-center">
        <div class="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 shadow-inner border border-primary/20">
          <CheckCircleIcon class="w-10 h-10 text-primary" />
        </div>
        
        <span class="text-xs uppercase tracking-[0.2em] font-bold text-accent mb-2">Thank you!</span>
        <h1 class="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Order Confirmed</h1>
        
        <p class="text-foreground/80 leading-relaxed mb-8 max-w-md mx-auto">
          Your vintage treasure is now officially yours. We've sent a confirmation email with all the details and tracking information.
        </p>

        <div class="bg-background border border-border p-4 rounded-md mb-8 inline-block shadow-inner w-full max-w-xs">
          <span class="text-xs uppercase tracking-widest text-foreground/50 font-bold block mb-1">Order Number</span>
          <span class="font-mono text-lg font-bold text-foreground tracking-widest">#VNTG-{{ Math.floor(100000 + Math.random() * 900000) }}</span>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center w-full">
          <NuxtLink to="/shop" class="bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-8 rounded font-bold uppercase tracking-widest text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap">
            Continue Shopping
          </NuxtLink>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckCircleIcon } from 'lucide-vue-next'
</script>
