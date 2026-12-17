import React from 'react'
import { useOutletContext } from 'react-router-dom'
import Banner from './Banner'
import productsData from '../assets/data/data.json'
import productImages from '../assets/photo/productImages'

const Card = () => {
  const { cartItems, addToCart, removeFromCart } = useOutletContext()

  return (
    <>
    <Banner />
    <div className='card-container'>
      {
      productsData.products.map((product) => {
        const inCart = cartItems.includes(product.id)

        return (
        <div className='card-box' key={product.id}>
          <img
            className='product-image'
            src={productImages[product.image]}
            alt={product.title.trim()}
          />
          <div className='product-details'>
            <h2>{product.title.trim()}</h2>
            <p>{product.category.trim()}</p>
            <button
              className='btn'
              onClick={() => inCart ? removeFromCart(product.id) : addToCart(product.id)}
            >
              {inCart ? 'Remove from cart' : 'Add to cart'}
            </button>
          </div>
        </div>
        )
      })
      }
    </div>
    </>
  )
}

export default Card