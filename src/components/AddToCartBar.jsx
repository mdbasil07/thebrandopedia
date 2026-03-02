import { useState } from 'react'

export default function AddToCartBar() {
    const [quantity, setQuantity] = useState(1)
    const [added, setAdded] = useState(false)

    function handleAdd() {
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
    }

    return (
        <div className="cart-bar">
            <div className="qty-selector">
                <button
                    className="qty-btn"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                    −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                    className="qty-btn"
                    onClick={() => setQuantity(q => q + 1)}
                >
                    +
                </button>
            </div>
            <button
                className={"add-to-cart-btn" + (added ? " added" : "")}
                onClick={handleAdd}
            >
                {added ? "Added ✓" : "Add to Cart  •  ₹" + (499 * quantity)}
            </button>
        </div>
    )
}
