import starFilled from '../assets/Icons & Logos/21.svg'
import starOutline from '../assets/Icons & Logos/20.svg'
import checkIcon from '../assets/Icons & Logos/13.svg'

const breakdown = [
    { stars: 5, percent: 72 },
    { stars: 4, percent: 18 },
    { stars: 3, percent: 7 },
    { stars: 2, percent: 2 },
    { stars: 1, percent: 1 },
]

const reviews = [
    {
        name: 'Shivani',
        time: '2 days ago',
        rating: 5,
        title: 'Perfect pre-workout coffee',
        text: 'Gives me the right kick before my workout and keeps me full. Hazelnut flavour is smooth and not too sweet.',
    },
    {
        name: 'Rohan',
        time: '1 week ago',
        rating: 5,
        title: 'Tastes like café-style cold coffee',
        text: 'Super easy to make, just shake with cold milk. Love that it has 15g protein and still feels light.',
    },
    {
        name: 'Aditi',
        time: '3 weeks ago',
        rating: 4,
        title: 'Great for busy mornings',
        text: 'I just mix it in a bottle and carry it to work. Could be a little less sweet for my taste, but overall amazing.',
    },
]

function RatingStars({ value }) {
    return (
        <div className="rating-stars">
            {Array.from({ length: 5 }).map((_, index) => {
                const filled = index + 1 <= value
                return (
                    <img
                        key={index}
                        src={filled ? starFilled : starOutline}
                        alt="star"
                        className="rating-star"
                    />
                )
            })}
        </div>
    )
}

export default function ReviewsSection() {
    const totalReviews = 128
    const averageRating = 4.5

    return (
        <section className="reviews-section">
            <h2 className="reviews-title">Reviews &amp; Ratings</h2>

            <div className="reviews-summary">
                <div className="reviews-score-card">
                    <span className="reviews-score">{averageRating.toFixed(1)}</span>
                    <RatingStars value={Math.round(averageRating)} />
                    <p className="reviews-based-on">Based on {totalReviews} reviews</p>
                </div>

                <div className="reviews-breakdown">
                    {breakdown.map(item => (
                        <div className="reviews-breakdown-row" key={item.stars}>
                            <span className="breakdown-label">{item.stars}</span>
                            <img src={starFilled} alt="star" className="breakdown-star" />
                            <div className="breakdown-bar">
                                <div
                                    className="breakdown-bar-fill"
                                    style={{ width: item.percent + '%' }}
                                />
                            </div>
                            <span className="breakdown-percent">{item.percent}%</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="reviews-filters">
                <button className="reviews-filter active">All ({totalReviews})</button>
                <button className="reviews-filter">With Photos (24)</button>
                <button className="reviews-filter">5 ★</button>
            </div>

            <div className="reviews-list">
                {reviews.map((review, index) => (
                    <article className="review-card" key={index}>
                        <header className="review-header">
                            <div className="review-avatar">
                                <span>{review.name.charAt(0)}</span>
                            </div>
                            <div className="review-meta">
                                <div className="review-name-row">
                                    <span className="review-name">{review.name}</span>
                                    <span className="review-time">{review.time}</span>
                                </div>
                                <div className="review-verified">
                                    <img src={checkIcon} alt="verified" />
                                    <span>Verified Buyer</span>
                                </div>
                            </div>
                        </header>

                        <div className="review-rating-row">
                            <RatingStars value={review.rating} />
                        </div>

                        <h3 className="review-title">{review.title}</h3>
                        <p className="review-text">{review.text}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

