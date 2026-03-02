<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="font-serif text-4xl mb-8 font-bold text-foreground">Curated Collection</h1>
    
    <div class="flex flex-col md:flex-row gap-8">
      <!-- Sidebar Filters -->
      <aside class="w-full md:w-64 flex-shrink-0 space-y-8" v-motion="{ initial: { opacity: 0, x: -20 }, enter: { opacity: 1, x: 0 } }">
        
        <!-- Search -->
        <div>
          <h3 class="font-serif text-lg font-bold mb-3">Search</h3>
          <div class="relative">
            <input 
              v-model="filters.searchArgs" 
              type="text" 
              placeholder="Keywords, brand..." 
              class="w-full text-sm pl-3 pr-8 py-2 border border-border bg-card rounded focus:border-primary outline-none focus:ring-1 focus:ring-primary placeholder:text-foreground/40"
            />
            <SearchIcon class="w-4 h-4 absolute right-3 top-2.5 text-foreground/40" />
          </div>
        </div>

        <!-- Categories -->
        <div>
          <h3 class="font-serif text-lg font-bold mb-3 border-b border-border pb-2">Category</h3>
          <ul class="space-y-2 mt-4 text-sm font-medium">
            <li v-for="cat in ['All', 'Women', 'Men', 'Kids', 'Vintage', 'Home']" :key="cat">
              <label class="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="radio" 
                  name="category" 
                  :value="cat" 
                  v-model="filters.category"
                  class="accent-primary w-4 h-4"
                />
                <span class="text-foreground/80 group-hover:text-primary transition-colors">{{ cat }}</span>
              </label>
            </li>
          </ul>
        </div>
        
        <!-- Condition Grading -->
        <div>
          <h3 class="font-serif text-lg font-bold mb-3 border-b border-border pb-2">Condition</h3>
          <ul class="space-y-2 mt-4 text-sm font-medium">
            <li v-for="cond in ['Mint', 'Excellent', 'Good', 'Fair']" :key="cond">
              <label class="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  :value="cond" 
                  v-model="filters.conditions"
                  class="accent-primary w-4 h-4 rounded-sm"
                />
                <span class="text-foreground/80 group-hover:text-primary transition-colors">{{ cond }}</span>
              </label>
            </li>
          </ul>
        </div>

        <!-- Collections -->
        <div>
          <h3 class="font-serif text-lg font-bold mb-3 border-b border-border pb-2">Featured</h3>
          <ul class="space-y-2 mt-4 text-sm font-medium">
            <li>
              <label class="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" v-model="filters.isRareFind" class="accent-primary w-4 h-4 rounded-sm"/>
                <span class="text-foreground/80 group-hover:text-primary transition-colors">Rare Finds</span>
              </label>
            </li>
            <li>
              <label class="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" v-model="filters.isUnder20" class="accent-primary w-4 h-4 rounded-sm"/>
                <span class="text-foreground/80 group-hover:text-primary transition-colors">Under ₱1,000</span>
              </label>
            </li>
          </ul>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-grow">
        
        <!-- Sorting & Views -->
        <div class="flex flex-wrap items-center justify-between mb-6 pb-4 border-b border-border text-sm" v-motion="{ initial: { opacity: 0 }, enter: { opacity: 1, transition: { delay: 100 } } }">
          <p class="text-foreground/70 font-medium">Showing <span class="font-bold text-foreground">{{ filteredProducts.length }}</span> results</p>
          
          <div class="flex items-center gap-6">
            <div class="flex items-center gap-2">
              <span class="text-foreground/60">Sort by:</span>
              <select v-model="sortBy" class="bg-card border border-border rounded py-1 pl-2 pr-6 outline-none focus:border-primary hover:border-border font-medium text-foreground">
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>
            
            <div class="hidden sm:flex items-center gap-2 border border-border p-1 rounded bg-card">
              <button @click="viewMode = 'grid'" :class="['p-1 rounded transition-colors', viewMode === 'grid' ? 'bg-primary/20 text-primary' : 'text-foreground/50 hover:text-foreground']"><GridIcon class="w-4 h-4" /></button>
              <button @click="viewMode = 'list'" :class="['p-1 rounded transition-colors', viewMode === 'list' ? 'bg-primary/20 text-primary' : 'text-foreground/50 hover:text-foreground']"><ListIcon class="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <!-- Products Grid -->
        <div 
          v-if="filteredProducts.length > 0"
          :class="['grid gap-6', viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1']"
        >
          <div v-for="(product, idx) in sortedProducts" :key="product.id" v-motion="{ initial: { opacity: 0, scale: 0.95 }, enter: { opacity: 1, scale: 1, transition: { delay: idx * 50 } } }">
             <ProductCard v-if="viewMode === 'grid'" :product="product" />
             <!-- List view card -->
             <div v-else class="flex flex-row border border-border bg-card rounded-lg overflow-hidden group hover:shadow-md transition-shadow">
                <NuxtLink :to="`/product/${product.id}`" class="w-48 h-48 flex-shrink-0 relative">
                  <span class="absolute top-2 left-2 z-10 px-2 py-1 text-[0.6rem] uppercase font-bold bg-accent text-accent-foreground rounded">{{ product.condition }}</span>
                  <img :src="product.images[0]" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </NuxtLink>
                <div class="p-4 flex flex-col flex-grow">
                  <div class="flex justify-between items-start mb-2">
                    <p class="text-xs uppercase tracking-widest text-primary font-bold">{{ product.brandName }}</p>
                    <button @click="wishlistStore.toggleWishlist(product)" class="hover:text-primary">
                      <HeartIcon :class="['w-5 h-5', wishlistStore.isInWishlist(product.id) ? 'fill-primary text-primary' : 'text-foreground/50']" />
                    </button>
                  </div>
                  <NuxtLink :to="`/product/${product.id}`"><h3 class="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors flex-grow">{{ product.title }}</h3></NuxtLink>
                  <p class="text-sm text-foreground/70 line-clamp-2 mb-4">{{ product.description }}</p>
                  <div class="mt-auto flex items-center justify-between border-t border-border pt-3">
                    <span class="font-bold text-lg font-sans">₱{{ product.price.toLocaleString() }}</span>
                    <button @click="cartStore.addToCart(product)" class="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-1.5 rounded text-sm uppercase font-bold tracking-widest disabled:opacity-50">Add to Cart</button>
                  </div>
                </div>
             </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-20 bg-card rounded-lg border border-border border-dashed flex flex-col items-center justify-center">
          <SearchIcon class="w-12 h-12 text-foreground/20 mb-4" />
          <h3 class="font-serif text-2xl font-bold text-foreground/60">No rare finds matched</h3>
          <p class="text-sm mt-2 text-foreground/50">Try removing some filters or adjusting your search.</p>
          <button @click="resetFilters" class="mt-6 text-sm underline text-secondary hover:text-primary transition-colors">Clear all filters</button>
        </div>

        <!-- Pagination Simulation -->
        <div v-if="filteredProducts.length > 0" class="flex justify-center mt-12 mb-8">
          <button class="bg-card hover:bg-card/80 border border-primary text-primary px-8 py-2 rounded font-bold uppercase tracking-widest text-sm transition-colors hover:shadow-sm">Load More Vintage</button>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { SearchIcon, GridIcon, ListIcon, HeartIcon } from 'lucide-vue-next'
import ProductCard from '~/components/ProductCard.vue'
import { useProductStore } from '~/stores/products'
import { useCartStore } from '~/stores/cart'
import { useWishlistStore } from '~/stores/wishlist'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const viewMode = ref<'grid' | 'list'>('grid')
const sortBy = ref('newest')

const filters = ref({
  searchArgs: (route.query.q as string) || '',
  category: (route.query.category as string) || 'All',
  conditions: [] as string[],
  isRareFind: false,
  isUnder20: false
})

const resetFilters = () => {
  filters.value = {
    searchArgs: '',
    category: 'All',
    conditions: [],
    isRareFind: false,
    isUnder20: false
  }
}

watch(() => route.query.category, (newVal) => {
  if (newVal) filters.value.category = newVal as string
})
watch(() => route.query.q, (newVal) => {
  if (newVal) filters.value.searchArgs = newVal as string
})

const filteredProducts = computed(() => {
  return productStore.products.filter(p => {
    // Search
    if (filters.value.searchArgs) {
      const q = filters.value.searchArgs.toLowerCase()
      const matchSearch = p.title.toLowerCase().includes(q) || p.brandName.toLowerCase().includes(q)
      if (!matchSearch) return false
    }
    
    // Category
    if (filters.value.category !== 'All' && p.category !== filters.value.category) return false
    
    // Condition
    if (filters.value.conditions.length > 0 && !filters.value.conditions.includes(p.condition)) return false
    
    // Collections
    if (filters.value.isRareFind && !p.isRareFind) return false
    if (filters.value.isUnder20 && !p.isUnder20) return false
    
    return true
  })
})

const sortedProducts = computed(() => {
  let sorted = [...filteredProducts.value]
  switch (sortBy.value) {
    case 'newest':
      sorted.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
      break
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'name':
      sorted.sort((a, b) => a.title.localeCompare(b.title))
      break
  }
  return sorted
})
</script>
