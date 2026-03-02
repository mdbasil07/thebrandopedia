import { useState } from 'react'
import starFilled from '../assets/Icons & Logos/21.svg'
import leafIcon from '../assets/Icons & Logos/8.svg'
import fireIcon from '../assets/Icons & Logos/10.svg'
import noAddedIcon from '../assets/Icons & Logos/9.svg'
import checkIcon from '../assets/Icons & Logos/13.svg'

import vanillaImg from '../assets/Images/10.jpeg'
import classicImg from '../assets/Images/11.jpeg'
import hazelnutImg from '../assets/Images/12.jpeg'
import assortedImg from '../assets/Images/13.jpeg'

const variants = [
    { id: 'classic', name: 'Classic', image: classicImg },
    { id: 'vanilla', name: 'Vanilla', image: vanillaImg },
    { id: 'hazelnut', name: 'Hazelnut', image: hazelnutImg },
    { id: 'assorted', name: 'Assorted', image: assortedImg, badge: 'Bestseller' },
]

export default function ProductInfo() {
    const [activeVariant, setActiveVariant] = useState('assorted')
    const [added, setAdded] = useState(false)

    function handleAddToCart() {
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
    }

    return (
        <section className="product-info">
            <div className="product-breadcrumbs">
                <span>Home</span>
                <span className="breadcrumb-separator">›</span>
                <span>Cold Brew Coffee</span>
                <span className="breadcrumb-separator">›</span>
                <span>Protein Coffee Classic</span>
            </div>

            <span className="product-category">Protein Coffee</span>

            <h1 className="product-title-main">Classic Protein Cold Coffee Powder</h1>

            <div className="rating-row">
                <img src={starFilled} alt="star" className="rating-star" />
                <img src={starFilled} alt="star" className="rating-star" />
                <img src={starFilled} alt="star" className="rating-star" />
                <img src={starFilled} alt="star" className="rating-star" />
                <img src={starFilled} alt="star" className="rating-star" />
                <span className="rating-count-inline">(4)</span>
            </div>

            <p className="product-description-main">
                Meet the new Protein-Powered Coffee. Each sachet gives you 15g of protein, boosted with 2
                espresso shots, no added sugar, and under 97 calories. Add cold water or milk, shake or
                blend, and you&apos;re ready to go. Perfect for when you need that extra strength in your
                daily routine. Each pack contains 5 sachets.
            </p>

            <div className="features-row">
                <div className="feature-item">
                    <img src={checkIcon} alt="15 gram protein" className="feature-icon" />
                    <span className="feature-text-small">15-gram protein</span>
                </div>
                <div className="feature-item">
                    <img src={leafIcon} alt="2 espresso shots" className="feature-icon" />
                    <span className="feature-text-small">2 espresso shots*</span>
                </div>
                <div className="feature-item">
                    <img src={noAddedIcon} alt="zero added sugar" className="feature-icon" />
                    <span className="feature-text-small">Zero added sugar</span>
                </div>
                <div className="feature-item">
                    <img src={fireIcon} alt="less than 100 cal" className="feature-icon" />
                    <span className="feature-text-small">Less than 100 cal</span>
                </div>
            </div>

            <button className="product-faq-link" type="button">
                FAQ<span className="product-faq-arrow">›</span>
            </button>

            <div className="product-variants">
                {variants.map(variant => {
                    const isActive = variant.id === activeVariant
                    return (
                        <button
                            key={variant.id}
                            type="button"
                            className={
                                'variant-card' + (isActive ? ' variant-card-active' : '')
                            }
                            onClick={() => setActiveVariant(variant.id)}
                        >
                            <div className="variant-image-wrap">
                                <img src={variant.image} alt={variant.name} />
                            </div>
                            <div className="variant-footer">
                                <span className="variant-name">{variant.name}</span>
                                {variant.badge && (
                                    <span className="variant-badge">{variant.badge}</span>
                                )}
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="product-cta">
                <button
                    type="button"
                    className="product-cta-bar"
                    onClick={handleAddToCart}
                >
                    <span className="product-cta-label">
                        {added ? 'Added ✓' : 'Add to cart'}
                    </span>
                    <div className="product-cta-prices">
                        <span className="product-cta-mrp">MRP ₹700</span>
                        <span className="product-cta-price">₹549</span>
                    </div>
                </button>
                <p className="product-cta-note">Inclusive of all taxes</p>
            </div>
        </section>
    )
}
