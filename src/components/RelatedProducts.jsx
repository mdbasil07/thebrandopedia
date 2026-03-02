import img10 from '../assets/Images/10.jpeg'
import img11 from '../assets/Images/11.jpeg'
import img12 from '../assets/Images/12.jpeg'
import img13 from '../assets/Images/13.jpeg'

const products = [
    { name: "French Vanilla Protein Coffee", price: "₹499", image: img10 },
    { name: "Classic Protein Coffee", price: "₹499", image: img11 },
    { name: "Hazelnut Protein Coffee", price: "₹499", image: img12 },
    { name: "Assorted Pack Protein Coffee", price: "₹897", image: img13 }
]

export default function RelatedProducts() {
    return (
        <div className="related-section">
            <h2 className="related-title">You May Also Like</h2>
            <div className="related-scroll">
                {products.map((product, index) => (
                    <div className="related-card" key={index}>
                        <img src={product.image} alt={product.name} />
                        <div className="related-card-body">
                            <p className="related-card-name">{product.name}</p>
                            <span className="related-card-price">{product.price}</span>
                            <button className="related-card-btn">Add</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
