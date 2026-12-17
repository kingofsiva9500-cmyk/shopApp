import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Template = () => {
  const [cartItems, setCartItems] = useState([])
  const [quantities, setQuantities] = useState({})
  const addToCart = (productId) => {
    setCartItems((cartItems) => cartItems.includes(productId) ? cartItems : [...cartItems, productId])
  }
  const removeFromCart = (productId) => {
    setCartItems((cartItems) => cartItems.filter((id) => id !== productId))
    setQuantities((quantities) => {
      const updatedQuantities = { ...quantities }
      delete updatedQuantities[productId]
      return updatedQuantities
    })
  }

  const handleQuantity = (productId, value) => {
    setQuantities((quantities) => ({ ...quantities, [productId]: (value) }))
  }
  return (
    <>
      <Navbar cartCount={cartItems.length} />
      <Outlet context={{ cartItems, addToCart, removeFromCart, handleQuantity, quantities }} />
    </>
  )
}

export default Template       