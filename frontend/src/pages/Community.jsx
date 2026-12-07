import React from 'react';
import './Community.css';
import CommunityOrbit from '../components/CommunityOrbit';
import AbhyasMohim from '../components/AbhyasMohim';
import AdventureGallery from '../components/AdventureGallery';

const Community = () => {
    return (
        <>
            <div className="community-page">

                <span className="community-tag">
                    BEYOND THE SUMMIT
                </span>

                <h1>
                    More Than Treks,<br />
                    We Are A Community.
                </h1>

                <p>
                    Every adventure creates a memory.
                    Every summit tells a story.
                    Together, we explore, learn and grow.
                </p>

                <a href="#abhyas-mohim" className="community-explore-btn">
                    Explore Our Journey ↓
                </a>

            </div>

            <CommunityOrbit />
            <AbhyasMohim />
            <AdventureGallery />

        </>
    );
};

export default Community;