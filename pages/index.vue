<template>
  <div class="px-4 py-8 md:py-12 space-y-16">
    <!-- Hero Section -->
    <section class="relative container mx-auto rounded-3xl overflow-hidden shadow-2xl bg-card border border-border min-h-[70vh] flex items-center bg-[url('https://picsum.photos/seed/thrifthero/2600/1400')] bg-cover bg-center">
      <div class="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent"></div>
      
      <div class="relative z-10 max-w-2xl px-8 md:px-16 space-y-8" v-motion="{ initial: { opacity: 0, x: -50 }, enter: { opacity: 1, x: 0, transition: { duration: 1000, type: 'spring' } } }">
        <span class="inline-block px-3 py-1 bg-accent/20 text-accent font-bold uppercase tracking-widest text-xs rounded-full shadow-sm backdrop-blur-md border border-accent/20">
          Sustainable & Curated
        </span>
        
        <h1 class="text-5xl md:text-7xl font-serif font-bold text-foreground leading-[1.1] drop-shadow-sm">
          Discover <br/> <span class="text-primary italic font-light">Timeless</span> Stories.
        </h1>
        
        <p class="text-lg md:text-xl text-foreground/80 max-w-xl leading-relaxed tracking-wide font-medium">
          Embrace the charm of perfectly aged vintage pieces and uniquely curated pre-loved fashion. Give new life to rare finds.
        </p>
        
        <div class="flex gap-4 pt-4">
          <NuxtLink to="/shop" class="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-md shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1 font-bold tracking-widest text-sm text-center">
            SHOP NEW ARRIVALS
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="container mx-auto">
      <div class="flex items-center justify-between mb-8" v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { duration: 800 } } }">
        <h2 class="text-3xl font-serif font-bold text-foreground">Shop by Category</h2>
        <NuxtLink to="/shop" class="text-sm font-bold uppercase tracking-widest text-secondary hover:text-secondary-foreground transition-colors border-b border-transparent hover:border-secondary">View All Categories</NuxtLink>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        <NuxtLink 
          v-for="(cat, index) in categories" 
          :key="cat.name" 
          :to="`/shop?category=${cat.name}`"
          class="relative h-64 md:h-80 block flip-wrapper perspective-1000"
          v-motion="{ initial: { opacity: 0, scale: 0.9 }, enter: { opacity: 1, scale: 1, transition: { delay: index * 100, duration: 500 } } }"
        >
          <div class="w-full h-full transition-transform duration-1000 preserve-3d flip-inner relative rounded-xl shadow-sm">
            <!-- Front -->
            <div class="absolute inset-0 backface-hidden w-full h-full rounded-xl overflow-hidden">
              <img :src="cat.image" :alt="cat.name" class="absolute inset-0 w-full h-full object-cover" />
              <div class="absolute inset-0 bg-foreground/30"></div>
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span class="text-3xl font-serif font-bold text-background drop-shadow-md bg-foreground/20 px-4 py-2 backdrop-blur-sm rounded-lg border border-background/10">{{ cat.name }}</span>
              </div>
            </div>
            <!-- Back -->
            <div class="absolute inset-0 backface-hidden rotate-y-180 bg-background flex flex-col items-center justify-center p-6 text-center border border-border rounded-xl shadow-inner">
              <span class="text-4xl font-serif font-bold text-primary drop-shadow-md mb-2">Shop {{ cat.name }}</span>
              <span class="text-xs uppercase tracking-widest font-bold text-foreground/60 border-t border-border pt-2 mt-4">View Collection</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="container mx-auto">
      <div class="flex flex-col items-center justify-center text-center mb-12" v-motion="{ initial: { opacity: 0, y: 30 }, enter: { opacity: 1, y: 0, transition: { duration: 800 } } }">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">Curator's Choice</span>
        <h2 class="text-4xl font-serif font-bold text-foreground mb-4">Rare Finds & Classics</h2>
        <div class="h-1 w-24 bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="(product, index) in featuredProducts" 
          :key="product.id" 
          :product="product" 
          v-motion="{ initial: { opacity: 0, y: 50 }, enter: { opacity: 1, y: 0, transition: { delay: index * 150, duration: 600 } } }"
        />
      </div>
    </section>

    <!-- Newsletter & Next Drop -->
    <section class="container mx-auto" v-motion="{ initial: { opacity: 0, y: 30 }, enter: { opacity: 1, y: 0, transition: { duration: 800 } } }">
      <div class="bg-card border-2 border-primary/20 rounded-2xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-lg">
        <div class="absolute inset-0 bg-primary/5 pattern-dots pointer-events-none"></div>
        
        <div class="relative z-10 w-full md:w-1/2">
          <span class="inline-flex items-center gap-2 px-3 py-1 bg-background text-foreground uppercase tracking-widest text-xs font-bold rounded-full mb-6 border border-border shadow-sm">
            <ClockIcon class="w-4 h-4 text-primary" /> Next Drop
          </span>
          <h2 class="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Volume 04: The Archive</h2>
          <p class="text-foreground/80 leading-relaxed font-medium mb-8 max-w-md">
            Our next curated collection of 50 hand-picked vintage pieces drops exactly at 8:00 PM (PHT) this coming Friday. Set your alarms.
          </p>
          
          <div class="flex gap-4 mb-8">
            <div class="bg-background border border-border p-4 rounded-lg min-w-20 text-center shadow-sm">
              <span class="block text-3xl font-mono font-bold text-secondary">{{ days }}</span>
              <span class="block text-[0.6rem] uppercase tracking-widest text-foreground/50 font-bold mt-1">Days</span>
            </div>
            <div class="bg-background border border-border p-4 rounded-lg min-w-20 text-center shadow-sm">
              <span class="block text-3xl font-mono font-bold text-secondary">{{ hours }}</span>
              <span class="block text-[0.6rem] uppercase tracking-widest text-foreground/50 font-bold mt-1">Hours</span>
            </div>
            <div class="bg-background border border-border p-4 rounded-lg min-w-20 text-center shadow-sm">
              <span class="block text-3xl font-mono font-bold text-secondary">{{ minutes }}</span>
              <span class="block text-[0.6rem] uppercase tracking-widest text-foreground/50 font-bold mt-1">Mins</span>
            </div>
            <div class="bg-background border border-border p-4 rounded-lg min-w-20 text-center shadow-sm text-primary">
              <span class="block text-3xl font-mono font-bold">{{ seconds }}</span>
              <span class="block text-[0.6rem] uppercase tracking-widest text-primary/70 font-bold mt-1">Secs</span>
            </div>
          </div>
        </div>
        
        <div class="relative z-10 w-full md:w-5/12 bg-background p-8 rounded-xl border border-border shadow-md">
          <h3 class="font-serif text-2xl font-bold mb-2">Early Access</h3>
          <p class="text-sm text-foreground/70 mb-6 font-medium">Join the newsletter. We send the secret password to our community 15 minutes before the site unlocks to the public.</p>
          
          <form @submit.prevent="handleSubscribe" class="space-y-4">
            <div>
              <input type="email" required placeholder="Email Address" v-model="emailInput" class="w-full px-4 py-3 bg-card border border-border rounded-md text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
            </div>
            <button type="submit" class="w-full bg-foreground text-background hover:bg-foreground/90 py-3 rounded-md font-bold uppercase tracking-widest text-sm transition-colors flex items-center justify-center gap-2">
              <MailIcon class="w-4 h-4" /> Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Value Proposition -->
    <section class="bg-card border-y border-border py-16 my-8">
      <div class="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-4">
        <div v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }" class="flex flex-col items-center space-y-4">
          <div class="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2 shadow-inner border border-primary/30">
            <LeafIcon class="w-8 h-8" />
          </div>
          <h3 class="font-serif text-xl font-bold">Sustainable Choice</h3>
          <p class="text-sm opacity-80 max-w-xs leading-relaxed">By buying vintage, you reduce waste and give perfectly good items a second chance.</p>
        </div>
        
        <div v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 300 } } }" class="flex flex-col items-center space-y-4">
          <div class="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-2 shadow-inner border border-secondary/30">
            <ShieldCheckIcon class="w-8 h-8" />
          </div>
          <h3 class="font-serif text-xl font-bold">Verified Quality</h3>
          <p class="text-sm opacity-80 max-w-xs leading-relaxed">Each item is thoroughly inspected, washed, and accurately graded for condition.</p>
        </div>
        
        <div v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 500 } } }" class="flex flex-col items-center space-y-4">
          <div class="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2 shadow-inner border border-accent/30">
            <PackageIcon class="w-8 h-8" />
          </div>
          <h3 class="font-serif text-xl font-bold">Fast & Secure Shipping</h3>
          <p class="text-sm opacity-80 max-w-xs leading-relaxed">Carefully packaged and shipped within 24 hours to ensure it arrives safely.</p>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { LeafIcon, ShieldCheckIcon, PackageIcon, ClockIcon, MailIcon } from 'lucide-vue-next'
import { useProductStore } from '~/stores/products'
import ProductCard from '~/components/ProductCard.vue'

const productStore = useProductStore()

const featuredProducts = computed(() => {
  return productStore.products.filter(p => p.isFeatured).slice(0, 4)
})

const categories = [
  { name: 'Women', image: 'https://picsum.photos/seed/womenclothes/800/800' },
  { name: 'Men', image: 'https://picsum.photos/seed/menclothes/800/800' },
  { name: 'Vintage', image: 'https://picsum.photos/seed/vintageitems/800/800' },
  { name: 'Home', image: 'https://picsum.photos/seed/homedecor/800/800' }
]

const emailInput = ref('')
const handleSubscribe = () => {
  alert(`Subscribed ${emailInput.value}!`)
  emailInput.value = ''
}

// Countdown Logic
const days = ref('00')
const hours = ref('00')
const minutes = ref('00')
const seconds = ref('00')
let countdownInterval: any = null

const updateCountdown = () => {
  const now = new Date()
  // Find next Friday at 20:00 (8 PM)
  const nextFriday = new Date()
  nextFriday.setDate(now.getDate() + ((5 - now.getDay() + 7) % 7 || 7)) 
  nextFriday.setHours(20, 0, 0, 0)
  
  if (now.getDay() === 5 && now.getHours() >= 20) {
    // If it's Friday after 8pm, target Next Friday
    nextFriday.setDate(now.getDate() + 7)
  }

  const diff = nextFriday.getTime() - now.getTime()
  
  days.value = Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0')
  hours.value = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0')
  minutes.value = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0')
  seconds.value = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0')
}

onMounted(() => {
  updateCountdown()
  countdownInterval = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if(countdownInterval) clearInterval(countdownInterval)
})
</script>
