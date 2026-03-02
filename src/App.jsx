import Header from './components/Header'
import ProductInfo from './components/ProductInfo'
import FAQSection from './components/FAQSection'
import RelatedProducts from './components/RelatedProducts'
import ReviewsSection from './components/ReviewsSection'
import Footer from './components/Footer'
import AddToCartBar from './components/AddToCartBar'

import heroImage from './assets/Images/2.jpeg'
import img14 from './assets/Images/14.jpeg'
import img3 from './assets/Images/3.jpeg'
import img4 from './assets/Images/4.jpeg'
import img5 from './assets/Images/5.jpeg'
import img6 from './assets/Images/6.jpeg'
import img7 from './assets/Images/7.jpeg'

import forbes from './assets/Icons & Logos/15.svg'
import timesOfIndia from './assets/Icons & Logos/16.svg'

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="hero-section">
        <img src={heroImage} alt="Classic Protein Cold Coffee Powder" />
      </div>
      <ProductInfo />

      <div className="as-seen-on">
        <p className="as-seen-on-title">As seen on</p>
        <div className="as-seen-on-logos">
          <img src={forbes} alt="Forbes" />
          <img src={timesOfIndia} alt="The Times of India" />
        </div>
      </div>

      <div className="image-gallery-section">
        <img src={img14} alt="Protein powered cold coffee" />
        <img src={img3} alt="Nutrition stats" />
        <img src={img4} alt="Everyday cold coffee, only stronger" />
        <img src={img5} alt="Upgrade to match your goals" />
        <img src={img6} alt="Three flavours" />
        <img src={img7} alt="Comes in three delicious flavours" />
      </div>

      <FAQSection />
      <RelatedProducts />
      <ReviewsSection />
      <Footer />
      <AddToCartBar />
    </div>
  )
}

export default App
