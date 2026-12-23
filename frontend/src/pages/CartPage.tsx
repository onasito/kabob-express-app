import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./CartPage.css";

const TIP_OPTIONS = [
  { label: "No tip", percent: 0 },
  { label: "10%", percent: 0.1 },
  { label: "15%", percent: 0.15 },
  { label: "20%", percent: 0.2 },
];

function formatPrice(amount: number) {
  return `$${amount.toFixed(2)}`;
}

// Rounds to whole cents so the tip and total don't show fractions of a cent
function roundToCents(amount: number) {
  return Math.round(amount * 100) / 100;
}

function CartPage() {
  const { items, totalItems, subTotal, updateQuantity, removeItem, clearCart } = useCart();

  // A preset percent, or "custom" when the customer types their own amount
  const [tipChoice, setTipChoice] = useState<number | "custom">(0.15);
  const [customTip, setCustomTip] = useState("");

  const tip =
    tipChoice === "custom" ? roundToCents(Math.max(0, parseFloat(customTip) || 0)) : roundToCents(subTotal * tipChoice);
  const total = subTotal + tip;

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <h1 className="cart-title">Shopping Cart</h1>
        <section className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/menu" className="cart-button cart-button-primary">
            Browse the menu
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1 className="cart-title">Shopping Cart</h1>

      <div className="cart-layout">
        {/* Left: the items */}
        <section className="cart-panel" aria-label="Items in your cart">
          <table className="cart-table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Quantity</th>
                <th scope="col">Price</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items.map((cartItem) => {
                const { item, quantity } = cartItem;
                const price = parseFloat(item.price);

                return (
                  <tr key={item.id}>
                    <td data-label="Item">
                      <div className="cart-item">
                        <img className="cart-item-image" src={item.image ?? "/kabob-logo.png"} alt="" />
                        <div>
                          <p className="cart-item-name">{item.name}</p>
                          <button type="button" className="cart-remove" onClick={() => removeItem(item.id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </td>
                    <td data-label="Quantity">
                      <div className="quantity-control">
                        <button
                          type="button"
                          className="quantity-button"
                          aria-label={`Remove one ${item.name}`}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="quantity-value" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          className="quantity-button"
                          aria-label={`Add one ${item.name}`}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td data-label="Price">{formatPrice(price)}</td>
                    <td data-label="Subtotal" className="cart-line-total">
                      {formatPrice(price * quantity)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="cart-panel-footer">
            <Link to="/menu" className="cart-link-button">
              ← Continue shopping
            </Link>
            <button type="button" className="cart-clear" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        </section>

        {/* Right: order summary and tip */}
        <aside className="cart-summary" aria-label="Order summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="summary-row">
            <span>
              Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
            </span>
            <span>{formatPrice(subTotal)}</span>
          </div>

          <fieldset className="tip-group">
            <legend className="tip-legend">Add a tip</legend>
            <div className="tip-options">
              {TIP_OPTIONS.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className="tip-option"
                  aria-pressed={tipChoice === option.percent}
                  onClick={() => setTipChoice(option.percent)}
                >
                  {option.label}
                </button>
              ))}
              <button
                type="button"
                className="tip-option"
                aria-pressed={tipChoice === "custom"}
                onClick={() => setTipChoice("custom")}
              >
                Custom
              </button>
            </div>

            {tipChoice === "custom" && (
              <label className="tip-custom">
                <span>Tip amount</span>
                <div className="tip-input-wrapper">
                  <span aria-hidden="true">$</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={customTip}
                    onChange={(event) => setCustomTip(event.target.value)}
                  />
                </div>
              </label>
            )}
          </fieldset>

          <div className="summary-row">
            <span>Tip</span>
            <span>{formatPrice(tip)}</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default CartPage;
