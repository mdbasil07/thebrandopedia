import { useState } from 'react'
import img2 from '../assets/Images/2.jpeg'
import img3 from '../assets/Images/3.jpeg'
import img4 from '../assets/Images/4.jpeg'
import img5 from '../assets/Images/5.jpeg'
import img6 from '../assets/Images/6.jpeg'
import img7 from '../assets/Images/7.jpeg'
import img8 from '../assets/Images/8.jpeg'
import img9 from '../assets/Images/9.jpeg'

const images = [img2, img3, img4, img5, img6, img7, img8, img9]

export default function ProductGallery() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <div className="gallery">
            <img
                src={images[activeIndex]}
                alt="Product"
                className="gallery-main-image"
            />
            <div className="gallery-thumbnails">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={"Thumbnail " + (index + 1)}
                        className={"gallery-thumb" + (index === activeIndex ? " active" : "")}
                        onClick={() => setActiveIndex(index)}
                    />
                ))}
            </div>
        </div>
    )
}
