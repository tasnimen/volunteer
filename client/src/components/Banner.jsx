// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Slide from './Slide';

import bgimg1 from '../assets/images/b1.png'
import bgimg2 from '../assets/images/b2.png'
import bgimg3 from '../assets/images/b3.png'

const Banner = () => {
    const slides = [
        {
            image: bgimg1,
            heading: 'Be the',
            highlighted: 'Change.',
            title: 'Volunteer Today!',
            description: 'Join hands with amazing people and make a real difference in your community.',
            primaryText: 'Explore Needs',
            primaryLink: '/need-volunteer',
            secondaryText: 'Create Post',
            secondaryLink: '/add-posted-tasks',
        },
        {
            image: bgimg2,
            heading: 'Create an',
            highlighted: 'Impact.',
            title: 'Help local causes',
            description: 'Share opportunities with volunteers and build stronger neighborhoods together.',
            primaryText: 'Browse Needs',
            primaryLink: '/need-volunteer',
            secondaryText: 'Add Opportunity',
            secondaryLink: '/add-posted-tasks',
        },
        {
            image: bgimg3,
            heading: 'Join the',
            highlighted: 'Movement.',
            title: 'Serve with purpose',
            description: 'Work with experts and new friends to support the causes you care about most.',
            primaryText: 'See Opportunities',
            primaryLink: '/need-volunteer',
            secondaryText: 'Create Post',
            secondaryLink: '/add-posted-tasks',
        },
    ]

    return (
        <div className='container mx-auto px-4 pb-12 sm:px-6 lg:px-8'>
            <style>{`
                .mySwiper {
                    position: relative;
                }

                .mySwiper .swiper-button-next,
                .mySwiper .swiper-button-prev {
                    color: #f8fafc;
                    padding: 0.25rem;
                    background: #047857;
                    width: 2rem;
                    height: 2rem;
                    border-radius: 9999px;
                    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.2);
                }

                @media (min-width: 768px) {
                    .mySwiper .swiper-button-next,
                    .mySwiper .swiper-button-prev {
                        width: 2.25rem;
                        height: 2.25rem;
                    }
                }

                .mySwiper .swiper-button-next::after,
                .mySwiper .swiper-button-prev::after {
                    font-size: 0.95rem;
                }

                .mySwiper .swiper-pagination-bullet {
                    width: 0.75rem;
                    height: 0.75rem;
                    background: rgba(148, 163, 184, 0.75);
                    opacity: 1;
                }

                .mySwiper .swiper-pagination-bullet-active {
                    background:#047857;
                    width: 0.95rem;
                    height: 0.95rem;
                }
            `}</style>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: true,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <Slide {...slide} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Banner;
