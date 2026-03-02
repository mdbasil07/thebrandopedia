import FAQItem from './FAQItem'

const faqs = [
    {
        question: "What is Protein Coffee?",
        answer: "Protein Coffee is a cold coffee mix packed with 15g of whey protein per serving. It combines the taste of real espresso with the benefits of protein — perfect for fitness enthusiasts and busy lifestyles."
    },
    {
        question: "How do I prepare it?",
        answer: "Just add 250ml of cold water or milk to one sachet (25g), shake well in a shaker or blend, and enjoy. For a creamier taste, use cold milk and blend."
    },
    {
        question: "Is there any added sugar?",
        answer: "No, Sleepy Owl Protein Coffee has no added sugar. It contains naturally occurring sugars and uses sucralose as a non-caloric sweetener."
    },
    {
        question: "How much caffeine does it have?",
        answer: "Each serving contains 2 espresso shots worth of caffeine — approximately 119mg per serving (1 sachet = 60mg caffeine equivalent)."
    },
    {
        question: "Can I drink it every day?",
        answer: "Yes! It is designed as an everyday cold coffee with added protein benefits. It has less than 100 calories per serving, making it a great daily choice."
    }
]

export default function FAQSection() {
    return (
        <section className="faq-section">
            <h2 className="faq-section-title">Customers Often Ask&mdash;</h2>
            {faqs.map((faq, index) => (
                <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                />
            ))}

            <div className="faq-footer">
                <p className="faq-footer-text">Got a different question?</p>
                <div className="faq-footer-actions">
                    <button type="button" className="faq-btn faq-btn-outline">
                        See our FAQ
                    </button>
                    <button type="button" className="faq-btn faq-btn-primary">
                        Mail us
                    </button>
                </div>
            </div>
        </section>
    )
}
