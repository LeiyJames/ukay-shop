<template>
  <div class="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
    <h1 class="font-serif text-3xl md:text-5xl mb-12 text-center font-bold text-foreground">Secure Checkout</h1>

    <!-- ... rest identical, skipping copy paste error avoidance ... -->
    <div v-if="cartStore.cartItems.length > 0" class="flex flex-col lg:flex-row gap-12">
      <!-- Checkout Form -->
      <div class="flex-grow space-y-12">
        <!-- Step 1: Account / Guest -->
        <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 100 } } }">
          <h2 class="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm border border-primary/30 font-sans">1</span>
            Contact Information
          </h2>
          <div class="bg-card border border-border p-6 rounded-lg shadow-sm space-y-4">
            <div>
              <label class="block text-xs uppercase tracking-widest font-bold mb-2">Email Address</label>
              <input type="email" v-model="form.email" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none focus:ring-1 focus:ring-primary placeholder:text-foreground/40" placeholder="you@example.com" />
            </div>
            <p class="text-xs text-foreground/50 italic mt-2">We'll use this to send your order confirmation and tracking details.</p>
          </div>
        </section>

        <!-- Step 2: Shipping -->
        <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 200 } } }">
          <h2 class="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm border border-primary/30 font-sans">2</span>
            Shipping Address
          </h2>
          <div class="bg-card border border-border p-6 rounded-lg shadow-sm space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs uppercase tracking-widest font-bold mb-2">First Name</label>
                <input type="text" v-model="form.firstName" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" />
              </div>
              <div>
                <label class="block text-xs uppercase tracking-widest font-bold mb-2">Last Name</label>
                <input type="text" v-model="form.lastName" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" />
              </div>
            </div>
            <div>
              <label class="block text-xs uppercase tracking-widest font-bold mb-2">Address</label>
              <input type="text" v-model="form.address" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" placeholder="House number, Street name..." />
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <div class="lg:col-span-2">
                <label class="block text-xs uppercase tracking-widest font-bold mb-2">City/Municipality</label>
                <input type="text" v-model="form.city" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" />
              </div>
              <div>
                <label class="block text-xs uppercase tracking-widest font-bold mb-2">Zip Code</label>
                <input type="text" v-model="form.zip" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" />
              </div>
            </div>
            <div>
              <label class="block text-xs uppercase tracking-widest font-bold mb-2">Phone Number</label>
              <input type="tel" v-model="form.phone" class="w-full text-sm p-3 border border-border bg-background rounded-md focus:border-primary outline-none" placeholder="+63 900 000 0000" />
            </div>
            
            <div class="pt-4 border-t border-border/50">
               <label class="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" v-model="form.billingSameAsShipping" class="accent-primary w-4 h-4 rounded-sm" />
                <span class="text-sm font-medium">Billing address is same as shipping</span>
              </label>
            </div>
          </div>
        </section>

        <!-- Step 3: Payment -->
        <section v-motion="{ initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { delay: 300 } } }">
          <h2 class="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm border border-primary/30 font-sans">3</span>
            Payment Method
          </h2>
          <div class="bg-card border border-border p-6 rounded-lg shadow-sm space-y-4">
            
            <label class="flex items-start gap-4 p-4 border rounded-md cursor-pointer transition-colors" :class="form.paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'">
              <input type="radio" value="cod" v-model="form.paymentMethod" class="accent-primary w-4 h-4 mt-1" />
              <div>
                <span class="block font-bold mb-1">Cash on Delivery (COD)</span>
                <span class="text-xs text-foreground/60 leading-relaxed block">Pay in cash right when your treasured finds arrive at your doorstep. Safe and simple.</span>
              </div>
            </label>

            <label class="flex items-start gap-4 p-4 border rounded-md cursor-pointer transition-colors" :class="form.paymentMethod === 'gcash' ? 'border-primary bg-primary/5' : 'border-border'">
              <input type="radio" value="gcash" v-model="form.paymentMethod" class="accent-primary w-4 h-4 mt-1" />
              <div>
                <span class="block font-bold mb-1 flex items-center gap-2">GCash <img src="https://upload.wikimedia.org/wikipedia/commons/2/2e/GCash_logo.svg" alt="GCash" class="h-4 pointer-events-none" /></span>
                <span class="text-xs text-foreground/60 leading-relaxed block">Securely pay via GCash. After clicking complete order, instructions with a QR code will be provided.</span>
              </div>
            </label>
            
          </div>
          <div class="mt-4 flex items-center justify-center gap-2 text-xs text-foreground/50 tracking-wide font-medium">
            <ShieldCheckIcon class="w-4 h-4" /> All transactions are highly encrypted.
          </div>
        </section>

      </div>

      <!-- Order Summary -->
      <div class="w-full lg:w-[22rem] flex-shrink-0" v-motion="{ initial: { opacity: 0, x: 20 }, enter: { opacity: 1, x: 0, transition: { delay: 400 } } }">
        <div class="bg-card border border-border rounded-lg p-6 shadow-md sticky top-24">
          <h2 class="font-serif text-xl font-bold mb-6 pb-4 border-b border-border">Review Order</h2>
          
          <div class="space-y-4 mb-6 pb-6 border-b border-border max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
            <div v-for="item in cartStore.cartItems" :key="item.product.id" class="flex gap-3">
              <div class="relative w-16 h-16 rounded overflow-hidden flex-shrink-0 border border-border">
                <img :src="item.product.images[0]" class="w-full h-full object-cover">
                <span class="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[0.6rem] font-bold w-4 h-4 flex items-center justify-center rounded-full z-10">{{ item.quantity }}</span>
              </div>
              <div class="flex flex-col text-sm flex-grow">
                <span class="font-bold line-clamp-1 mb-1 font-serif">{{ item.product.title }}</span>
                <span class="text-xs text-foreground/50 uppercase tracking-widest">{{ item.product.condition }}</span>
                <span class="font-bold font-sans mt-auto border border-border inline-block bg-background px-1 text-[0.6rem] w-max">₱{{ (item.product.price).toLocaleString() }}</span>
              </div>
            </div>
          </div>
          
          <div class="space-y-3 text-sm mb-6 pb-6 border-b border-border font-medium">
            <div class="flex justify-between">
              <span class="text-foreground/70 uppercase tracking-widest text-[10px]">Subtotal</span>
              <span class="font-sans">₱{{ cartStore.totalAmount.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-foreground/70 uppercase tracking-widest text-[10px]">Standard Shipping</span>
              <span class="font-sans">₱{{ shippingCost.toLocaleString() }}</span>
            </div>
          </div>
          
          <div class="flex justify-between items-center mb-8">
            <span class="font-serif font-bold text-xl text-foreground">Total</span>
            <span class="font-bold text-2xl text-primary font-sans">₱{{ (cartStore.totalAmount + shippingCost).toLocaleString() }}</span>
          </div>
          
          <button @click="completeOrder" class="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded font-bold uppercase tracking-widest text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 flex justify-center items-center gap-2" :disabled="isProcessing">
            <span v-if="!isProcessing">{{ form.paymentMethod === 'cod' ? 'Confirm COD Order' : 'Pay via GCash' }}</span>
            <span v-else class="flex items-center justify-center gap-2 text-primary-foreground">Processing...</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ShieldCheckIcon } from 'lucide-vue-next'
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()
const router = useRouter()

const form = ref({
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  zip: '',
  phone: '',
  billingSameAsShipping: true,
  paymentMethod: 'cod'
})

const shippingCost = ref(150)
const isProcessing = ref(false)

const completeOrder = () => {
  isProcessing.value = true
  setTimeout(() => {
    cartStore.cartItems = []
    router.push('/order-confirmation')
  }, 1500)
}

onMounted(() => {
  if (cartStore.cartItems.length === 0) {
    router.push('/shop')
  }
})
</script>
