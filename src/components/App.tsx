import { useState, useMemo } from 'react';
import { Basket } from '../core/Basket';
import { products, deliveryRules, offers } from '../data/catalogue';
import '../styles/App.css';

function App() {
  const [basket] = useState(() => new Basket(products, deliveryRules, offers));
  const [basketItems, setBasketItems] = useState<string[]>([]);
  const [total, setTotal] = useState<number>(0);

  const updateBasket = () => {
    const items = basket.getItems();
    setBasketItems(items);
    setTotal(basket.total());
  };

  const handleAddProduct = (productCode: string) => {
    basket.add(productCode);
    updateBasket();
  };

  const handleRemoveProduct = (productCode: string) => {
    const index = basketItems.indexOf(productCode);
    if (index !== -1) {
      basketItems.splice(index, 1);
      basket.clear();
      basketItems.forEach((item) => basket.add(item));
      updateBasket();
    }
  };

  const handleClearBasket = () => {
    basket.clear();
    updateBasket();
  };

  const getItemCount = (code: string) => {
    return basketItems.filter((item) => item === code).length;
  };

  const subtotal = useMemo(() => {
    return basketItems.reduce((sum, code) => {
      const product = products.find((p) => p.code === code);
      return sum + (product?.price || 0);
    }, 0);
  }, [basketItems]);

  const discount = useMemo(() => {
    let totalDiscount = 0;
    for (const offer of offers) {
      totalDiscount += offer.apply([...basketItems]);
    }
    return totalDiscount;
  }, [basketItems]);

  const deliveryCost = useMemo(() => {
    const totalAfterDiscounts = subtotal - discount;
    if (totalAfterDiscounts >= 90) return 0;
    if (totalAfterDiscounts >= 50) return 2.95;
    return 4.95;
  }, [subtotal, discount]);

  return (
    <div className="app">
      <header className="header">
        <h1>Acme Widget Co</h1>
        <p className="subtitle">Sales System</p>
      </header>

      <main className="main">
        <section className="products-section">
          <h2>Products</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.code} className="product-card">
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-code">Code: {product.code}</p>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                </div>
                <button
                  className="add-button"
                  onClick={() => handleAddProduct(product.code)}
                >
                  Add to Basket
                </button>
              </div>
            ))}
          </div>

          {offers.length > 0 && (
            <div className="offers-section">
              <h3>Special Offers</h3>
              <ul className="offers-list">
                {offers.map((offer, index) => (
                  <li key={index}>{offer.description}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="basket-section">
          <div className="basket-header">
            <h2>Shopping Basket</h2>
            {basketItems.length > 0 && (
              <button className="clear-button" onClick={handleClearBasket}>
                Clear Basket
              </button>
            )}
          </div>

          {basketItems.length === 0 ? (
            <div className="empty-basket">
              <p>Your basket is empty</p>
              <p className="hint">Add products to get started</p>
            </div>
          ) : (
            <>
              <div className="basket-items">
                {products.map((product) => {
                  const count = getItemCount(product.code);
                  if (count === 0) return null;

                  return (
                    <div key={product.code} className="basket-item">
                      <span className="item-name">{product.name}</span>
                      <div className="item-controls">
                        <button
                          className="quantity-button"
                          onClick={() => handleRemoveProduct(product.code)}
                        >
                          −
                        </button>
                        <span className="item-quantity">×{count}</span>
                        <button
                          className="quantity-button"
                          onClick={() => handleAddProduct(product.code)}
                        >
                          +
                        </button>
                      </div>
                      <span className="item-price">
                        ${(product.price * count).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="basket-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount:</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Delivery:</span>
                  <span>
                    {deliveryCost === 0 ? 'Free' : `$${deliveryCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
