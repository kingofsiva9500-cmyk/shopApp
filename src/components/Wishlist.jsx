import { useState } from 'react';
import shopcart from '../assets/shopcart.png';
import { useOutletContext } from 'react-router-dom';
import productsData from '../assets/data/data.json';
import productImages from '../assets/photo/productImages';

const Wishlist = () => {

  const { cartItems, handleQuantity, quantities } = useOutletContext();
  const [customMode, setCustomMode] = useState({});
  const [customInputs, setCustomInputs] = useState({});

  const quantity = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const maxQuantity = 500;
  const subtotal = cartItems.reduce((total, productId) => {
    const product = productsData.products.find((item) => item.id === productId);
    const selectedQuantity = quantities[productId] ?? 1;
    return total + (product ? product.price * selectedQuantity : 0);
  }, 0);
  const totalQuantity = cartItems.reduce(
    (total, productId) => total + (quantities[productId] ?? 1), 0
  );

  return (
    <div className='container'>

      <div className='small-container'>

        {cartItems.length === 0 && (
          <>
            <img src={shopcart} alt="Shop Cart" className='carimg' />

            <p>No product is selected!</p>

            <hr className='line' />

            <div className='total-container'>
              <div className='total-row'>
                <span>SUBTOTAL :</span>
                <span>$0.00</span>
              </div>

              <div className='total-row'>
                <span>TOTAL QUANTITY :</span>
                <span>0</span>
              </div>

              <div className='total-row'>
                <span>SHIPPING :</span>
                <span className='free'>FREE</span>
              </div>
            </div>

            <hr className='line' />

            <div className='total-container'>
              <div className='total-row'>
                <span>TOTAL :</span>
                <span>$0.00</span>
              </div>
            </div>
          </>
        )}

      </div>

      {cartItems.length > 0 && (
        <div className='cartItems'>

          {cartItems.map((productId) => {
            const product = productsData.products.find(
              (item) => item.id === productId
            );

            if (!product) return null;

            const selectedQuantity = quantities[productId] ?? 1;
            const customInput = customInputs[productId] ?? '11';
            const customQuantity = Number(customInput);
            let isValidCustomQuantity = false;

            if (
              customInput !== "" &&
              !isNaN(customInput) &&
              Number.isInteger(Number(customInput)) &&
              Number(customInput) > 10 &&
              Number(customInput) <= maxQuantity
            ) {
              isValidCustomQuantity = true;
            }

            return (
              <div className='cart-item' key={product.id}>
                <img
                  src={productImages[product.image]}
                  alt={product.title.trim()}
                  className='cart-item-image'
                />

                <div className='top-datails'>
                  <h2>{product.title.trim()}</h2>
                  <p>In stock</p>
                  <div className='quantity-price'>
                    {customMode[productId] ? (
                      <div>
                        <input
                          type="text"
                          min="11"
                          max={maxQuantity}
                          step="1"
                          value={customInput}
                          onChange={(event) =>
                            setCustomInputs((previous) => ({
                              ...previous,
                              [productId]: event.target.value
                            }))
                          }
                          placeholder="Enter quantity"
                        />
                        <button
                          type="button"
                          disabled={!isValidCustomQuantity}
                          onClick={() => {
                            if (isValidCustomQuantity) {
                              handleQuantity(productId, customQuantity);
                            }
                          }}
                        >
                          Update
                        </button>
                      </div>
                    ) : selectedQuantity <= 10 ? (
                      <label>
                        <select
                          value={selectedQuantity}
                          onChange={(event) => {
                            if (event.target.value === '10+') {
                              setCustomMode((previous) => ({
                                ...previous,
                                [productId]: true
                              }));
                              setCustomInputs((previous) => ({
                                ...previous,
                                [productId]: '11'
                              }));
                            } else {
                              handleQuantity(productId, (event.target.value));
                            }
                          }}
                        >
                          {quantity.map((value) => (
                            <option key={value} value={value}>
                              {value}
                            </option>
                          ))}
                          <option value="10+">10+</option>
                        </select>
                      </label>
                    ) : null}
                  </div>
                </div>
                <div className='price'>
                  <span>${product.price}</span>
                  {customMode[productId] && customQuantity > maxQuantity ? (
                    <span className='morequantity'>This seller has only <br />
                      500 quantity.</span>
                  ) : (
                    <div className='bottom-total'>
                      <span className='total-name'>Total</span>
                      <span>${product.price * selectedQuantity}</span>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
          <div className='bottom-holl'>
            <hr className='bottom-line' />
            <div className='bottom-container'>

              <div className='total-rows'>
                <span>SUBTOTAL :</span>
                <span>${subtotal}</span>
              </div>

              <div className='total-rows'>
                <span>TOTAL QUANTITY :</span>
                <span>{totalQuantity}</span>
              </div>

              <div className='total-rows'>
                <span>SHIPPING :</span>
                <span className='free'>FREE</span>
              </div>
            </div>

            <hr className='bottom-line' />

            <div>
              <div className='total-rows'>
                <span>TOTAL :</span>
                <span>${subtotal}</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Wishlist;