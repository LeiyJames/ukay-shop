<template>
  <div class="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
    <div class="mb-16 text-center" v-motion="{ initial: { opacity: 0, scale: 0.95 }, enter: { opacity: 1, scale: 1 } }">
      <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Fit & Style</span>
      <h1 class="font-serif text-4xl md:text-5xl font-bold text-foreground">Size Guide</h1>
      <div class="h-1 w-24 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mt-6"></div>
    </div>

    <div class="space-y-12">
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-md text-center max-w-2xl mx-auto">
        <h2 class="font-serif text-3xl font-bold mb-6 text-foreground">Vintage Sizing Explained</h2>
        <p class="text-foreground/80 leading-relaxed mb-6">
          Vintage clothing sizes (especially pieces from the 60s to 90s) run completely differently from modern fast-fashion sizing. A vintage "Large" is often closer to a modern "Medium" or even "Small." 
        </p>
        <div class="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-6 py-3 rounded-md font-bold text-sm tracking-wide uppercase">
          <AlertTriangleIcon class="w-5 h-5"/> Always check exact measurements.
        </div>
      </section>

      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 200 } } }">
        <h2 class="font-serif text-3xl font-bold mb-8 text-center text-foreground">How We Measure</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 class="font-bold text-xs uppercase text-primary tracking-[0.2em] mb-4 flex items-center gap-2">
              <ShirtIcon class="w-5 h-5" /> Tops & Jackets
            </h3>
            <ul class="space-y-6">
              <li class="border-b border-border/50 pb-4">
                <span class="block font-serif text-xl font-bold mb-1">Chest (Pit to Pit)</span>
                <span class="text-sm text-foreground/70">Measured straight across the chest from armpit to armpit while the garment is laying flat. Double this number for full chest circumference.</span>
              </li>
              <li class="border-b border-border/50 pb-4">
                <span class="block font-serif text-xl font-bold mb-1">Length</span>
                <span class="text-sm text-foreground/70">Measured straight down the center back, from the highest point of the shoulder (or collar seam) to the very bottom hem.</span>
              </li>
              <li>
                <span class="block font-serif text-xl font-bold mb-1">Sleeve</span>
                <span class="text-sm text-foreground/70">Measured from the shoulder seam down to the end of the cuff.</span>
              </li>
            </ul>
          </div>
          
          <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 class="font-bold text-xs uppercase text-primary tracking-[0.2em] mb-4 flex items-center gap-2">
              <ScissorsIcon class="w-5 h-5" /> Bottoms (Pants/Skirts)
            </h3>
            <ul class="space-y-6">
              <li class="border-b border-border/50 pb-4">
                <span class="block font-serif text-xl font-bold mb-1">Waist</span>
                <span class="text-sm text-foreground/70">Measured straight across the top waistband while flat and doubled.</span>
              </li>
              <li class="border-b border-border/50 pb-4">
                <span class="block font-serif text-xl font-bold mb-1">Inseam</span>
                <span class="text-sm text-foreground/70">Measured from the crotch seam straight down the inner leg to the bottom hem.</span>
              </li>
              <li>
                <span class="block font-serif text-xl font-bold mb-1">Rise</span>
                <span class="text-sm text-foreground/70">Measured from the crotch seam straight up the front to the top of the waistband. Crucial for determining high-waisted or low-rise fit.</span>
              </li>
            </ul>
          </div>
          
        </div>
      </section>
      
      <div v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 300 } } }" class="text-center mt-12 bg-background p-8 rounded-lg border border-border border-dashed">
        <h3 class="font-serif text-2xl font-bold mb-4">Pro Tip for Buying Vintage</h3>
        <p class="text-foreground/80 max-w-xl mx-auto leading-relaxed">
           Grab your favorite, best-fitting shirt or pair of jeans. Lay it perfectly flat on the ground and take its measurements using a tape measure. Compare those numbers directly to the "Exact Measurements" section on our product pages.
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangleIcon, ShirtIcon, ScissorsIcon } from 'lucide-vue-next'
</script>
