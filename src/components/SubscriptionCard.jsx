import { useState } from 'react'
import checkBlue from '../assets/Icons & Logos/24.svg'

export default function SubscriptionCard() {
    const [tab, setTab] = useState('onetime')

    return (
        <div className="subscription-card">
            <div className="subscription-tabs">
                <button
                    className={"subscription-tab" + (tab === 'onetime' ? " active" : "")}
                    onClick={() => setTab('onetime')}
                >
                    One Time
                </button>
                <button
                    className={"subscription-tab" + (tab === 'subscribe' ? " active" : "")}
                    onClick={() => setTab('subscribe')}
                >
                    Subscribe & Save
                </button>
            </div>
            <div className="subscription-body">
                {tab === 'onetime' ? (
                    <div>
                        <div className="subscription-price-row">
                            <span className="price-current">₹499</span>
                            <span className="price-original">₹599</span>
                        </div>
                        <ul className="subscription-features">
                            <li>
                                <img src={checkBlue} alt="check" />
                                Free delivery on orders above ₹500
                            </li>
                            <li>
                                <img src={checkBlue} alt="check" />
                                5 sachets per box (25g each)
                            </li>
                        </ul>
                    </div>
                ) : (
                    <div>
                        <div className="subscription-price-row">
                            <span className="price-current">₹449</span>
                            <span className="price-original">₹599</span>
                            <span className="subscription-save">Save ₹150</span>
                        </div>
                        <ul className="subscription-features">
                            <li>
                                <img src={checkBlue} alt="check" />
                                Extra 10% off on subscription
                            </li>
                            <li>
                                <img src={checkBlue} alt="check" />
                                Free delivery every month
                            </li>
                            <li>
                                <img src={checkBlue} alt="check" />
                                Cancel anytime
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}
