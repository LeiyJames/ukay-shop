import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { Product } from './products'
import { computed } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const wishlistItems = useLocalStorage<Product[]>('cozy-thrift-wishlist', [])

  const toggleWishlist = (product: Product) => {
    const existingIndex = wishlistItems.value.findIndex(p => p.id === product.id)
    if (existingIndex !== -1) {
      wishlistItems.value.splice(existingIndex, 1)
    } else {
      wishlistItems.value.push(product)
    }
  }

  const isInWishlist = (id: string) => {
    return wishlistItems.value.some(p => p.id === id)
  }

  const wishlistCount = computed(() => wishlistItems.value.length)

  return { wishlistItems, toggleWishlist, isInWishlist, wishlistCount }
})
