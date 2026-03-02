import logo from '../assets/Images/1.jpeg'
import instagram from '../assets/Icons & Logos/31.svg'
import facebook from '../assets/Icons & Logos/32.svg'
import twitter from '../assets/Icons & Logos/33.svg'
import youtube from '../assets/Icons & Logos/34.svg'
import linkedin from '../assets/Icons & Logos/35.svg'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <img src={logo} alt="Sleepy Owl" className="footer-logo" />
                <p>
                    Our journey started with three friends with a shared vision. It was simple:
                    introduce people to real good coffee. Today, we&apos;re making high-quality,
                    freshly roasted coffee accessible to everyone with our exclusive products.
                </p>
                <div className="footer-newsletter">
                    <input
                        type="email"
                        placeholder="Email Newsletter"
                        className="footer-input"
                    />
                    <button type="button" className="footer-newsletter-btn">
                        →
                    </button>
                </div>

                <div className="footer-social">
                    <img src={instagram} alt="Instagram" />
                    <img src={twitter} alt="Twitter" />
                    <img src={facebook} alt="Facebook" />
                    <img src={youtube} alt="YouTube" />
                    <img src={linkedin} alt="LinkedIn" />
                </div>
            </div>

            <div className="footer-bottom">
                <span>© 2026 Sleepy Owl Coffee</span>
                <span className="footer-bottom-links">
                    <span>Privacy</span>
                    <span>Terms of Use</span>
                </span>
            </div>
        </footer>
    )
}

