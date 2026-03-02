import { useState } from 'react'
import arrowIcon from '../assets/Icons & Logos/22.svg'

export default function FAQItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="faq-item">
            <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
                {question}
                <img
                    src={arrowIcon}
                    alt="toggle"
                    className={"faq-arrow" + (isOpen ? " open" : "")}
                />
            </button>
            <div className={"faq-answer" + (isOpen ? " open" : "")}>
                <p>{answer}</p>
            </div>
        </div>
    )
}
