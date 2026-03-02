import logo from '../assets/Images/1.jpeg'
import searchIcon from '../assets/Icons & Logos/37.svg'
import cartIcon from '../assets/Icons & Logos/38.svg'
import downArrow from '../assets/Icons & Logos/22.svg'

export default function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <button className="header-shop">
                    <span className="header-shop-label">Shop</span>
                    <img src={downArrow} alt="Open shop menu" className="header-shop-arrow" />
                </button>
            </div>
            <img src={logo} alt="Sleepy Owl" className="header-logo" />
            <div className="header-right">
                <img src={searchIcon} alt="Search" className="header-icon" />
                <img src={cartIcon} alt="Cart" className="header-icon" />
            </div>
        </header>
    )
}
