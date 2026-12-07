
import React from 'react';
import './CommunityOrbit.css';

import photo1 from '../assets/shivtrek1.jpg';
import photo2 from '../assets/shivabhyas.jpg';
import photo3 from '../assets/shivneri3.jpg';
import photo4 from '../assets/shivtrek2.jpg';
import photo5 from '../assets/shivneri1.jpg';
import photo6 from '../assets/shivneri2.jpg';

const CommunityOrbit = () => {
    return (
        <section className="community-experience">

            <img
                className="experience-background"
                src={photo1}
                alt="ExploreWithUs adventure"
            />

            <div className="experience-overlay"></div>

            <div className="experience-content">
                <span>THE EXPLOREWITHUS EXPERIENCE</span>

                <h2>
                    WE DON'T JUST TREK.
                    <br />
                    WE CREATE STORIES.
                </h2>

                <p>
                    Mountains bring us together.
                    Adventures make us stronger.
                    Memories stay with us forever.
                </p>

                <a href="#abhyas-mohim">
                    DISCOVER OUR JOURNEY ↓
                </a>
            </div>

            <div className="floating-memories">
                <div className="floating-photo float-one">
                    <img src={photo2} alt="Shivneri memories" />
                </div>

                <div className="floating-photo float-two">
                    <img src={photo3} alt="Fort exploration" />
                </div>

                <div className="floating-photo float-three">
                    <img src={photo4} alt="Trekking adventure" />
                </div>

                <div className="floating-photo float-four">
                    <img src={photo5} alt="Community moments" />
                </div>

                <div className="floating-photo float-five">
                    <img src={photo6} alt="ExploreWithUs memories" />
                </div>
            </div>

            <div className="experience-bottom">
                <span>EXPLORE</span>
                <span>EXPERIENCE</span>
                <span>CONNECT</span>
                <span>REPEAT</span>
            </div>

        </section>
    );
};

export default CommunityOrbit;
