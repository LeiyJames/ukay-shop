<template>
  <div class="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
    <div class="mb-16" v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0 } }">
      <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Policies & Information</span>
      <h1 class="font-serif text-4xl md:text-5xl font-bold text-foreground">Shipping & Returns</h1>
      <div class="h-1 w-24 bg-gradient-to-r from-secondary to-transparent mt-6"></div>
    </div>

    <div class="space-y-12">
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shadow-inner border border-primary/30">
            <PackageIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">Shipping Information</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-6 font-medium">
          Once your order is successfully placed, please allow 1-2 business days for processing and packing. Each vintage item is carefully folded and packaged securely in eco-friendly, biodegradable mailers. We ship via our trusted local couriers.
        </p>

        <ul class="space-y-4 mb-6">
          <li class="flex items-start gap-3 bg-background p-4 rounded-md border border-border/50">
            <span class="text-primary mt-1"><CheckCircle2Icon class="w-5 h-5"/></span>
            <div>
              <span class="block font-bold text-lg mb-1">Standard Shipping (₱150)</span>
              <span class="text-sm text-foreground/70 leading-relaxed">Metro Manila: 3-5 business days. <br/>Provincial Vis/Min: 5-7 business days.</span>
            </div>
          </li>
          <li class="flex items-start gap-3 bg-background p-4 rounded-md border border-border/50">
            <span class="text-primary mt-1"><CheckCircle2Icon class="w-5 h-5"/></span>
            <div>
              <span class="block font-bold text-lg mb-1">Same-Day Delivery</span>
              <span class="text-sm text-foreground/70 leading-relaxed">Available within Metro Manila via Lalamove or Grab. Rate is calculated upon dispatch (usually ₱150-₱350). Payment must be made immediately via GCash for this option. Contact us via Instagram DM to arrange.</span>
            </div>
          </li>
        </ul>
      </section>

      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 200 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shadow-inner border border-secondary/30">
            <RefreshCcwIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">Return Policy</h2>
        </div>

        <p class="text-foreground/80 leading-relaxed mb-6 font-medium">
          Vintage clothing naturally possesses character and minor signs of previous wear. We do our absolute best to detail and photograph all flaws accurately. Therefore, please review the condition, fabric, and <NuxtLink to="/size-guide" class="text-primary underline">exact measurements</NuxtLink> before purchasing.
        </p>

        <div class="bg-background border border-border rounded-md p-6 space-y-4 shadow-inner">
          <h3 class="font-bold text-lg text-foreground uppercase tracking-widest mb-4">Refunds via Store Credit</h3>
          <p class="text-foreground/70 text-sm leading-relaxed">If an item does not fit or you change your mind, we gladly accept returns for <strong>Store Credit only</strong> within 7 days of receiving your package.</p>
          
          <ul class="list-disc pl-5 text-sm space-y-2 text-foreground/70 font-medium">
            <li>Item must be in identically documented condition.</li>
            <li>The Cozy Thrift hangtag must still be attached securely.</li>
            <li>Return shipping fees are the responsibility of the buyer.</li>
            <li>Underwear, swimwear, and altered items are final sale.</li>
          </ul>
        </div>
        
        <div class="mt-8 pt-6 border-t border-border">
          <h4 class="font-serif text-xl font-bold mb-2">How to start a return:</h4>
          <p class="text-foreground/70 text-sm leading-relaxed">
            Email us your Order Number and piece name at <a href="mailto:returns@cozythrift.com" class="text-primary underline font-bold">returns@cozythrift.com</a>. We will provide our return warehouse address.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PackageIcon, RefreshCcwIcon, CheckCircle2Icon } from 'lucide-vue-next'
</script>
