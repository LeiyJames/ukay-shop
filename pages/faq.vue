<template>
  <div class="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
    <div class="mb-16" v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0 } }">
      <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Help Center</span>
      <h1 class="font-serif text-4xl md:text-5xl font-bold text-foreground">Frequently Asked Questions</h1>
      <div class="h-1 w-24 bg-gradient-to-r from-secondary to-transparent mt-6"></div>
    </div>

    <div class="space-y-12">
      <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }" class="bg-card p-8 md:p-12 rounded-lg border border-border shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shadow-inner border border-primary/30">
            <HelpCircleIcon class="w-6 h-6" />
          </div>
          <h2 class="font-serif text-3xl font-bold">General Information</h2>
        </div>
        
        <p class="text-foreground/80 leading-relaxed mb-8 font-medium">
          Everything you need to know about our curation process, authenticity, and how drops work at Cozy Thrift Shop.
        </p>

        <ul class="space-y-6">
          <li v-for="(faq, index) in faqs" :key="index" class="bg-background p-6 rounded-md border border-border/50">
            <span class="block font-serif text-xl font-bold mb-3 text-foreground">{{ faq.question }}</span>
            <span class="text-sm text-foreground/70 leading-relaxed block">{{ faq.answer }}</span>
          </li>
        </ul>
        
        <div class="mt-10 pt-6 border-t border-border">
          <h4 class="font-serif text-xl font-bold mb-2">Still need help?</h4>
          <p class="text-foreground/70 text-sm leading-relaxed">
            Reach out to our support team at <a href="mailto:hello@cozythrift.com" class="text-primary underline font-bold">hello@cozythrift.com</a>.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HelpCircleIcon } from 'lucide-vue-next'

const faqs = [
  {
    question: "Are all items authentic vintage?",
    answer: "We curate a meticulously selected mix of true vintage (20+ years old) and high-quality pre-loved modern pieces. Each item's page clearly indicates if it is a 'True Vintage' find or a modern sustainable choice."
  },
  {
    question: "Do you wash the clothes before selling?",
    answer: "Absolutely. 100% of our garments are professionally laundered, steamed, and treated before being listed. They arrive at your doorstep fresh and ready to wear!"
  },
  {
    question: "How often do you add new arrivals?",
    answer: "We drop new curated collections every Friday at 8:00 PM (PHT). Follow our social media and join our newsletter for early access previews."
  },
  {
    question: "Can I reserve an item?",
    answer: "Because most vintage items are 1-of-1 (only one available), we operate on a first-come, first-served basis. Placing an item in your cart does not reserve it until checkout is fully completed."
  },
  {
    question: "Do you buy vintage clothing from individuals?",
    answer: "Yes! If you have well-maintained vintage pieces from the 60s to the 90s, please send us an email with clear photos. We currently do not buy fast-fashion brands."
  }
]
</script>
