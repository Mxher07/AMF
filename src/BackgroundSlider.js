// BackgroundSlider.js
import React, { useEffect, useRef, useState } from 'react';
import img1 from './images/1.jpg';
import img2 from './images/2.jpg';
import img3 from './images/3.jpg';
import img4 from './images/4.jpg';
import img5 from './images/5.jpg';
import img6 from './images/6.jpg';
import img7 from './images/7.jpg';
import img8 from './images/8.jpg';

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const BackgroundSlider = () => {
    const [currentBg, setCurrentBg] = useState(0); // 0 or 1
    const [bgImages, setBgImages] = useState([images[0], images[1]]);
    const bgRefs = [useRef(null), useRef(null)];
    const imageIndexRef = useRef(1); // Start from the second image (index 1)
    const totalImages = images.length;
    
    // Preload all images
    useEffect(() => {
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            const nextImageIndex = (imageIndexRef.current % totalImages);
            const nextBg = 1 - currentBg; // Switch between 0 and 1

            // Update the image source for the *next* background element
            setBgImages(prev => {
                const newImages = [...prev];
                newImages[nextBg] = images[nextImageIndex];
                return newImages;
            });

            // Switch the current active background
            setCurrentBg(nextBg);

            imageIndexRef.current = (imageIndexRef.current + 1) % totalImages;
        }, 6000); // 6 seconds total cycle time (5s display + 1s transition)

        return () => clearInterval(interval);
    }, [currentBg, totalImages]);

    const backgroundStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'opacity 1s ease-in-out', // CSS handles the transition
        filter: 'brightness(0.8) blur(2px)', // 略微变暗和模糊，增强内容可读性
        transform: 'scale(1.05)' // 稍微放大，避免模糊边缘
    };

    return (
        <>
            {/* Background 1 */}
            <div
                ref={bgRefs[0]}
                style={{
                    ...backgroundStyle,
                    zIndex: -3, // 确保在遮罩层之下
                    opacity: currentBg === 0 ? 1 : 0,
                    backgroundImage: `url(${bgImages[0]})`
                }}
            />
            {/* Background 2 */}
            <div
                ref={bgRefs[1]}
                style={{
                    ...backgroundStyle,
                    zIndex: -3,
                    opacity: currentBg === 1 ? 1 : 0,
                    backgroundImage: `url(${bgImages[1]})`
                }}
            />
            {/* Dark Overlay for Content Readability */}
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.3)', // 30% 黑色遮罩
                    zIndex: -2,
                }}
            />
        </>
    );
};

export default BackgroundSlider;