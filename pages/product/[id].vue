<template>
  <div v-if="product" class="container mx-auto px-4 py-8 md:py-16">
    <div class="mb-6" v-motion="{ initial: { opacity: 0, x: -20 }, enter: { opacity: 1, x: 0 } }">
      <NuxtLink to="/shop" class="text-xs uppercase tracking-widest text-foreground/60 hover:text-primary transition-colors flex items-center gap-2">
        <ArrowLeftIcon class="w-4 h-4" /> Back to Collection
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
      
      <!-- Image Gallery -->
      <div v-motion="{ initial: { opacity: 0, scale: 0.95 }, enter: { opacity: 1, scale: 1, transition: { duration: 600 } } }">
        <div 
          class="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-card border border-border shadow-md select-none group"
          @mousemove="handleMouseMove"
          @mouseenter="isHovering = true"
          @mouseleave="isHovering = false"
          ref="imageContainer"
          :class="isHovering ? 'cursor-none' : ''"
        >
          <img 
            :src="activeImage" 
            :alt="product.title" 
            class="absolute inset-0 w-full h-full object-cover" 
          />
          
          <!-- Loupe Magnifier overlay -->
          <div 
            v-show="isHovering"
            class="absolute z-20 w-48 h-48 border-2 border-primary/50 shadow-[0_4px_16px_rgba(0,0,0,0.5)] pointer-events-none rounded-full overflow-hidden bg-no-repeat"
            :style="{ 
              left: `${loupePosition.x}px`, 
              top: `${loupePosition.y}px`,
              transform: 'translate(-50%, -50%)',
              backgroundImage: `url(${activeImage})`,
              backgroundPosition: `${backgroundPosition.x}% ${backgroundPosition.y}%`,
              backgroundSize: '250%'
            }"
          >
            <!-- Crosshair indicator inside loupe -->
            <div class="absolute inset-0 flex items-center justify-center opacity-30">
               <div class="w-px h-2 bg-primary"></div>
               <div class="h-px w-2 bg-primary absolute"></div>
            </div>
            <div class="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.4)] rounded-full border border-white/20"></div>
          </div>

          <!-- Dim backdrop when magnifying -->
          <div 
            class="absolute inset-0 bg-background/40 backdrop-blur-[1px] pointer-events-none transition-opacity duration-300"
            :class="isHovering ? 'opacity-100' : 'opacity-0'"
          ></div>

          <div class="absolute top-4 left-4 z-30 flex flex-col gap-2 pointer-events-none">
            <span class="px-3 py-1 text-xs uppercase tracking-widest font-bold bg-accent text-accent-foreground rounded backdrop-blur-md shadow-sm border border-accent/20">
              {{ product.condition }} Condition
            </span>
            <span v-if="product.isVintage" class="px-3 py-1 text-xs uppercase tracking-widest font-bold bg-secondary text-secondary-foreground rounded backdrop-blur-md shadow-sm border border-secondary/20">
              True Vintage
            </span>
          </div>
        </div>
        
        <!-- Thumbnails -->
        <div class="flex gap-4 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          <button 
            v-for="(img, idx) in product.images" 
            :key="idx" 
            @click="activeImage = img"
            class="w-20 h-24 rounded-md overflow-hidden flex-shrink-0 border-2 transition-all"
            :class="activeImage === img ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100'"
          >
            <img :src="img" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Details -->
      <div class="flex flex-col space-y-6" v-motion="{ initial: { opacity: 0, y: 30 }, enter: { opacity: 1, y: 0, transition: { delay: 200, duration: 600 } } }">
        
        <div class="pb-6 border-b border-border">
          <p class="text-sm uppercase tracking-[0.2em] font-bold text-primary mb-2">{{ product.brandName }}</p>
          <h1 class="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">{{ product.title }}</h1>
          <div class="flex items-end gap-3 mb-2">
            <span class="text-3xl font-sans font-bold text-foreground tracking-tight">₱{{ product.price.toLocaleString() }}</span>
            <span v-if="product.originalPrice" class="text-lg line-through text-foreground/40 font-sans tracking-tight mb-1">₱{{ product.originalPrice.toLocaleString() }}</span>
          </div>
          <p v-if="product.stockStatus === 1" class="text-xs text-accent font-bold uppercase tracking-widest flex items-center gap-1">
            <AlertCircleIcon class="w-3.5 h-3.5" /> Only 1 Available
          </p>
        </div>

        <p class="text-foreground/80 leading-relaxed font-medium">{{ product.description }}</p>

        <!-- Product Specs Accordion Simulation -->
        <div class="space-y-4 pt-4">
          
          <div class="border border-border rounded-lg bg-card overflow-hidden transition-all duration-300">
            <button @click="openSection = openSection === 'measurements' ? '' : 'measurements'" class="w-full flex justify-between items-center px-5 py-4 text-sm font-bold uppercase tracking-widest hover:bg-foreground/5 transition-colors">
              Exact Measurements
              <ChevronDownIcon :class="['w-4 h-4 transition-transform', openSection === 'measurements' ? 'rotate-180' : '']" />
            </button>
            <div v-show="openSection === 'measurements'" class="px-5 pb-5 text-sm text-foreground/70 leading-relaxed border-t border-border/50 pt-3">
              <p class="mb-2 italic">Crucial for vintage fit. Please check against a garment you already own.</p>
              <p class="font-mono bg-background p-3 rounded text-foreground inline-block border border-border shadow-inner mt-2">{{ product.exactMeasurements }}</p>
              <p class="mt-3 font-bold text-xs uppercase tracking-widest">Marked Size: <span class="text-primary">{{ product.size }}</span></p>
            </div>
          </div>

          <div class="border border-border rounded-lg bg-card overflow-hidden transition-all duration-300">
            <button @click="openSection = openSection === 'condition' ? '' : 'condition'" class="w-full flex justify-between items-center px-5 py-4 text-sm font-bold uppercase tracking-widest hover:bg-foreground/5 transition-colors">
              Condition & Fabric
              <ChevronDownIcon :class="['w-4 h-4 transition-transform', openSection === 'condition' ? 'rotate-180' : '']" />
            </button>
            <div v-show="openSection === 'condition'" class="px-5 pb-5 text-sm text-foreground/70 leading-relaxed border-t border-border/50 pt-3">
              <div class="mb-4">
                <span class="font-bold text-foreground text-xs uppercase tracking-widest mb-1 block">Material:</span>
                <p>{{ product.fabricMaterial }}</p>
              </div>
              <div>
                <span class="font-bold text-foreground text-xs uppercase tracking-widest mb-1 block">Condition Grading ({{ product.condition }}):</span>
                <p>{{ product.conditionExplanation }}</p>
              </div>
            </div>
          </div>

        </div>

        <!-- Actions -->
        <div class="pt-6 flex gap-4 mt-auto">
          <button 
            @click="cartStore.addToCart(product)"
            :disabled="product.stockStatus === 0"
            class="flex-grow bg-primary text-primary-foreground py-4 rounded-md font-bold uppercase tracking-widest text-sm shadow-md hover:bg-primary/90 hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            <ShoppingCartIcon class="w-5 h-5" /> Add to Cart
          </button>
          
          <button 
            @click="wishlistStore.toggleWishlist(product)"
            class="w-14 h-14 flex items-center justify-center rounded-md border border-border bg-card shadow-sm hover:border-primary hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            :class="wishlistStore.isInWishlist(product.id) ? 'border-primary text-primary bg-primary/5' : 'text-foreground/50'"
            aria-label="Toggle Wishlist"
          >
            <HeartIcon :class="['w-5 h-5', wishlistStore.isInWishlist(product.id) ? 'fill-current' : '']" />
          </button>
        </div>

      </div>
    </div>
  </div>
  <div v-else class="container mx-auto px-4 py-20 text-center">
    <h2 class="text-2xl font-serif text-foreground/60">Story not found.</h2>
    <NuxtLink to="/shop" class="mt-4 inline-block text-primary underline font-bold uppercase tracking-widest text-sm">Return to Collection</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeftIcon, AlertCircleIcon, ChevronDownIcon, ShoppingCartIcon, HeartIcon } from 'lucide-vue-next'
import { useProductStore } from '~/stores/products'
import { useCartStore } from '~/stores/cart'
import { useWishlistStore } from '~/stores/wishlist'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const id = route.params.id as string
const product = computed(() => productStore.products.find(p => p.id === id))

const activeImage = ref('')
const openSection = ref('measurements')

// Loupe Magnifier Logic
const imageContainer = ref<HTMLElement | null>(null)
const isHovering = ref(false)
const loupePosition = ref({ x: 0, y: 0 })
const backgroundPosition = ref({ x: 0, y: 0 })

const handleMouseMove = (e: MouseEvent) => {
  if (!imageContainer.value) return
  const rect = imageContainer.value.getBoundingClientRect()
  
  // Mouse position relative to container
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  loupePosition.value = { x, y }
  
  // Calculate percentage mapping for the background image
  const xPercent = (x / rect.width) * 100
  const yPercent = (y / rect.height) * 100
  
  backgroundPosition.value = { x: xPercent, y: yPercent }
}

onMounted(() => {
  if (product.value) {
    activeImage.value = product.value.images[0]
    cartStore.addRecentlyViewed(product.value)
  }
})
</script>
