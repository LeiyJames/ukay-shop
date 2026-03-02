import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { Product } from './products'

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore('cart', () => {
  const cartItems = useLocalStorage<CartItem[]>('cozy-thrift-cart', [])

  const addToCart = (product: Product) => {
    const existing = cartItems.value.find(item => item.product.id === product.id)
    if (existing) {
      if (existing.quantity < product.stockStatus) {
        existing.quantity++
      }
    } else {
      cartItems.value.push({ product, quantity: 1 })
    }
  }

  const removeFromCart = (id: string) => {
    cartItems.value = cartItems.value.filter(item => item.product.id !== id)
  }

  const totalAmount = computed(() => {
    return cartItems.value.reduce((total, item) => total + (item.product.price * item.quantity), 0)
  })
  
  const cartCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0)
  })

  // Recently Viewed
  const recentlyViewed = useLocalStorage<Product[]>('cozy-thrift-recent', [])
  const addRecentlyViewed = (product: Product) => {
    const existingIndex = recentlyViewed.value.findIndex(p => p.id === product.id)
    if (existingIndex !== -1) {
      recentlyViewed.value.splice(existingIndex, 1)
    }
    recentlyViewed.value.unshift(product)
    if (recentlyViewed.value.length > 10) {
      recentlyViewed.value.pop()
    }
  }

  return { cartItems, addToCart, removeFromCart, totalAmount, cartCount, recentlyViewed, addRecentlyViewed }
})
