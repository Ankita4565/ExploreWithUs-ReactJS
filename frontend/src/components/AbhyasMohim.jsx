
import React from 'react';
import './AbhyasMohim.css';
import mohim1 from '../assets/shivneri3.jpg';
import mohim2 from '../assets/shivtrek2.jpg';
import mohim3 from '../assets/shivneri5.jpg';
import mohim4 from '../assets/shivneri1.jpg';


const AbhyasMohim = () => {
    return (
        <section className="abhyas-mohim" id="abhyas-mohim">

            <div className="abhyas-heading">
                <span>आमचा ऐतिहासिक वारसा</span>

                <h2>शिवनेरी अभ्यास मोहीम</h2>

                <p className="abhyas-tagline">
                    इतिहास जाणून घेऊया, वारसा जपूया!
                </p>
            </div>

            <div className="abhyas-intro">
                <p>
                    शिवनेरी... केवळ एक किल्ला नाही,
                    तर स्वराज्याच्या इतिहासातील एक प्रेरणादायी पर्व!
                    छत्रपती शिवाजी महाराजांच्या जन्माने पावन झालेली
                    ही भूमी प्रत्येक इतिहासप्रेमीच्या मनात अभिमान
                    जागवणारी आहे.
                </p>

                <p>
                    याच ऐतिहासिक वारशाची ओळख अधिक जवळून व्हावी,
                    इतिहास केवळ ऐकण्यापुरता न राहता प्रत्यक्ष
                    अनुभवता आणि समजून घेता यावा, या उद्देशाने
                    आम्ही शिवनेरी अभ्यास मोहिमेचे आयोजन केले.
                </p>

                <p>
                    या मोहिमेत किल्ल्यावरील प्रत्येक वास्तू,
                    प्रत्येक प्रवेशद्वार आणि ऐतिहासिक ठिकाणांचे
                    महत्त्व समजून घेतले. किल्ला केवळ फिरून न पाहता,
                    त्याची रचना आणि त्यामागचा इतिहास जाणून घेण्यावर
                    भर दिला.
                </p>
            </div>

            <div className="abhyas-cards">

                <div className="abhyas-card">
                    <h3>इतिहास आणि वारसा</h3>
                    <p>
                        शिवनेरीचा इतिहास, ऐतिहासिक वास्तू,
                        प्रवेशद्वारे आणि त्यांचे महत्त्व जाणून घेणे.
                    </p>
                </div>

                <div className="abhyas-card">
                    <h3>गडभ्रमंतीची योग्य दृष्टी</h3>
                    <p>
                        किल्ला कसा पाहावा, त्याची रचना कशी
                        समजून घ्यावी आणि इतिहासाचा अनुभव कसा घ्यावा.
                    </p>
                </div>

                <div className="abhyas-card">
                    <h3>संवर्धन आणि जबाबदारी</h3>
                    <p>
                        गड-किल्ल्यांवर स्वच्छता राखणे,
                        ऐतिहासिक वास्तू जपणे आणि सुरक्षित
                        दुर्गभ्रमंती करणे.
                    </p>
                </div>

            </div>

            <div className="mohim-gallery">
                <div className="mohim-gallery-heading">
                    <span>आठवणींचा ठेवा</span>
                    <h3>मोहिमेतील काही अविस्मरणीय क्षण</h3>
                    <p>इतिहास जाणून घेताना, एकत्र अनुभवलेले काही खास क्षण...</p>
                </div>

                <div className="mohim-gallery-grid">
                    <div className="mohim-photo featured-photo">
                        <img src={mohim1} alt="शिवनेरी अभ्यास मोहीम" />
                    </div>
                    <div className="mohim-photo">
                        <img src={mohim2} alt="शिवनेरी किल्ला अभ्यास" />
                    </div>
                    <div className="mohim-photo">
                        <img src={mohim3} alt="मोहिमेतील क्षण" />
                    </div>
                    <div className="mohim-photo">
                        <img src={mohim4} alt="मोहिमेतील आठवणी" />
                    </div>
                </div>
            </div>

            <div className="abhyas-highlight">
                गड-किल्ले केवळ सर करायचे नसतात,
                तर ते समजून घ्यायचे, अनुभवायचे आणि जपायचे असतात!
            </div>

        </section>
    );
};

export default AbhyasMohim;
