
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

import { toggleFavourite as toggleFavouritePure } from '../features.js'

import {
  subscribeToFavourites,
  toggleFavouriteInFirestore,
} from '../services/favourites.js'

export default function CartProvider({ children }) {
  const { user } = useAuth()

  // Keep the cart in localStorage for each user.
  const [cart, setCart] = useLocalStorage(
    user ? `ce-cart-${user.uid}` : null,
    []
  )

  // Favourites are stored in Firestore.
  const [favourites, setFavourites] = useState([])
  const [favouritesError, setFavouritesError] = useState(null)

  // Listen to favourites in real time.
  useEffect(() => {
    if (!user) {
      setFavourites([])
      setFavouritesError(null)
      return
    }

    setFavouritesError(null)

    const unsubscribe = subscribeToFavourites(
      user.uid,
      setFavourites,
      (err) => setFavouritesError(err.message)
    )

    return unsubscribe
  }, [user])

  // Add an item to the cart.
  const addToCart = useCallback((item) => {
    setCart((previous) => {
      const existing = previous.find(
        (line) => line.item.id === item.id
      )

      if (existing) {
        return previous.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...previous, { item, qty: 1 }]
    })
  }, [setCart])

  // Change item quantity.
  const changeQty = useCallback((itemId, delta) => {
    setCart((previous) =>
      previous
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  // Remove an item from the cart.
  const removeFromCart = useCallback((itemId) => {
    setCart((previous) =>
      previous.filter((line) => line.item.id !== itemId)
    )
  }, [setCart])

  // Add or remove an item from Firestore favourites.
  const toggleFavourite = useCallback((itemId, vendorId) => {
    if (!user) return

    const favouriteItem = { itemId, vendorId }

    // Use the pure function to determine the next favourite state.
    const nextFavourites = toggleFavouritePure(
      favourites,
      favouriteItem
    )

    const isFavourite =
      nextFavourites.length < favourites.length

    // Update Firestore.
    toggleFavouriteInFirestore(
      user.uid,
      favouriteItem,
      isFavourite
    ).catch((err) => {
      setFavouritesError(err.message)
      console.error('Favourite update failed:', err)
    })
  }, [user, favourites])

  // Clear the cart after successfully placing an order.
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Calculate cart information and memoize the context value.
  const value = useMemo(() => {
    const count = cart.reduce(
      (sum, line) => sum + line.qty,
      0
    )

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    return {
      cart,
      count,
      total,
      favourites,
      favouritesError,
      toggleFavourite,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    }
  }, [
    cart,
    favourites,
    favouritesError,
    toggleFavourite,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  ])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
