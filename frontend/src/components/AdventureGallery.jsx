import React from 'react';
import './AdventureGallery.css';
import treking1 from '../assets/mountain.jpg';
import treking2 from '../assets/tofh.jpg';
import treking3 from '../assets/trek2.jpg';
import treking4 from '../assets/fam.jpg';

const AdventureGallery = () => {
    return (
        <section className="adventure-gallery">

            <div className="adventure-heading">
                <span>आमचा सह्याद्री प्रवास</span>
                <h2>सह्याद्रीच्या वाटेवर...</h2>
                <p>
                    प्रत्येक गडाची एक गोष्ट, प्रत्येक वाटेची एक आठवण
                    आणि प्रत्येक मोहिमेतून मिळालेला एक नवा अनुभव!
                </p>
            </div>

            <div className="adventure-grid">

                <div className="adventure-card">
                    <div className="adventure-image">
                        <img src={treking1} alt="Trek adventure" />
                    </div>
                    <div className="adventure-info">
                        <span>गडभ्रमंती</span>
                        <h3>सह्याद्रीची भटकंती</h3>
                        <p>निसर्गाच्या सानिध्यात अनुभवलेला एक अविस्मरणीय प्रवास.</p>
                    </div>
                </div>

                <div className="adventure-card">
                    <div className="adventure-image">
                        <img src={treking2} alt="Fort exploration" />
                    </div>
                    <div className="adventure-info">
                        <span>ऐतिहासिक वारसा</span>
                        <h3>इतिहासाच्या पाऊलखुणा</h3>
                        <p>प्रत्येक किल्ल्याच्या वास्तूत दडलेला इतिहास जाणून घेण्याचा अनुभव.</p>
                    </div>
                </div>

                <div className="adventure-card">
                    <div className="adventure-image">
                        <img src={treking3} alt="Mountain trekking" />
                    </div>
                    <div className="adventure-info">
                        <span>निसर्ग अनुभव</span>
                        <h3>डोंगरवाटांवरील आठवणी</h3>
                        <p>हिरव्यागार वाटा, सुंदर दृश्ये आणि सोबतींची साथ.</p>
                    </div>
                </div>

                <div className="adventure-card">
                    <div className="adventure-image">
                        <img src={treking4} alt="Team adventure" />
                    </div>
                    <div className="adventure-info">
                        <span>टीम Moments</span>
                        <h3>एकत्र अनुभवलेले क्षण</h3>
                        <p>प्रत्येक मोहिमेत तयार झालेल्या खास आठवणी.</p>
                    </div>
                </div>

            </div>

        </section>
    );
};

export default AdventureGallery;