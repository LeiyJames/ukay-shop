<template>
  <div class="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
    <div class="mb-16" v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0 } }">
      <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Quality Standard</span>
      <h1 class="font-serif text-4xl md:text-5xl font-bold text-foreground">Condition Grading</h1>
      <div class="h-1 w-24 bg-gradient-to-r from-secondary to-transparent mt-6"></div>
      
      <p class="text-foreground/80 mt-8 max-w-2xl leading-relaxed">
        Part of the magic of vintage clothing is the life it lived before reaching you. A beautifully distressed jacket or a naturally faded tee can be highly sought after. However, we believe in complete transparency about every piece's condition.
      </p>
    </div>

    <div class="space-y-12">
      <!-- Mint -->
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shadow-inner border border-secondary/30 flex-shrink-0">
            <SparklesIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">Mint</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-6 font-medium italic">
          Pristine and uncompromised. Grade 1.
        </p>

        <div class="bg-background border border-border rounded-md p-6 space-y-4 shadow-inner">
          <ul class="list-disc pl-5 text-sm space-y-2 text-foreground/70 font-medium">
            <li>Flawless piece, looks completely unworn or gently washed once.</li>
            <li>"Deadstock" or New Old Stock (NOS) usually falls here.</li>
            <li>No holes, no fading, no loose threads, perfect hardware.</li>
          </ul>
        </div>
      </section>

      <!-- Excellent -->
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 200 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shadow-inner border border-primary/30 flex-shrink-0">
            <CheckCircleIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">Excellent</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-6 font-medium italic">
          Worn, but perfectly preserved. Grade 2.
        </p>

        <div class="bg-background border border-border rounded-md p-6 space-y-4 shadow-inner">
          <ul class="list-disc pl-5 text-sm space-y-2 text-foreground/70 font-medium">
            <li>Shows very natural, minimal signs of wear (e.g. slight uniform fading on denim).</li>
            <li>Absolutely no rips, glaring stains, or missing crucial buttons.</li>
            <li>The vast majority of our curated items are in this condition.</li>
          </ul>
        </div>
      </section>

      <!-- Good -->
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 300 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent shadow-inner border border-accent/30 flex-shrink-0">
            <EyeIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">Good</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-6 font-medium italic">
          Character-rich with visible life. Grade 3.
        </p>

        <div class="bg-background border border-border rounded-md p-6 space-y-4 shadow-inner">
          <ul class="list-disc pl-5 text-sm space-y-2 text-foreground/70 font-medium">
            <li>Item is completely wearable and structurally sound, but has distinctly visible flaws.</li>
            <li>May have a tiny pinhole, missing non-essential button, or slight discoloration.</li>
            <li>Certain pieces (like 90s Carhartt workwear or 70s rock tees) actually look best in this grade!</li>
          </ul>
        </div>
      </section>

      <!-- Fair -->
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 400 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full border border-foreground/30 bg-background flex flex-shrink-0 items-center justify-center text-foreground/50 shadow-inner">
            <AlertCircleIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold text-foreground/80">Fair</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-6 font-medium italic">
          Heavily flawed, museum or repair pieces. Grade 4.
        </p>

        <div class="bg-background border border-border rounded-md p-6 space-y-4 shadow-inner">
          <ul class="list-disc pl-5 text-sm space-y-2 text-foreground/70 font-medium">
            <li>Significant fading, noticeable unrepairable tears, or large stains.</li>
            <li>We only list these items if the piece is historically significant or highly sought-after but flawed.</li>
            <li>Sold strictly As-Is, perfectly priced for tailors and upcyclers.</li>
          </ul>
        </div>
      </section>

      <section class="mt-12 bg-background p-8 rounded-lg border border-border border-dashed shadow-sm text-center">
        <h3 class="font-serif text-xl font-bold mb-3">Our Commitment</h3>
        <p class="text-foreground/70 text-sm leading-relaxed max-w-2xl mx-auto">
          We inspect every garment rigorously. Any flaw that downgrades a piece to "Good" or "Fair" will always be clearly noted in the product description and heavily photographed in the gallery. No surprises.
        </p>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import { SparklesIcon, CheckCircleIcon, EyeIcon, AlertCircleIcon } from 'lucide-vue-next'
</script>
