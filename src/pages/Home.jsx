import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { useState } from 'react';
function Home() {
  const navigate = useNavigate();
const [activeFAQ, setActiveFAQ] = useState(null);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/signup");
  };
const faqData = [
    {
      question: "Why was this site created?",
      answer: "Traditional interview prep is expensive and inaccessible. CRACKIT-AI makes professional-level interview coaching free and available 24/7 using AI."
    },
    {
      question: "How accurate is the AI feedback?",
      answer: "Our AI analyzes your answers using proven frameworks like STAR method. Accuracy improves with detailed job descriptions and resume uploads (Pro feature)."
    },
    {
      question: "Works for any job role?",
      answer: "Yes! From Software Engineer to Marketing Manager, interns to executives. Paste any job description and get tailored questions instantly."
    },
    {
      question: "Better than ChatGPT?",
      answer: "Unlike ChatGPT, we generate role-specific questions, provide structured feedback, track your progress, and simulate real interview timing."
    },
    {
      question: "My own job description?",
      answer: "Absolutely! Paste any job description from LinkedIn/Indeed/company sites. Works for freshers, experienced professionals, any industry."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };
  return (
    <div className="home-container">
      {/* Hero - More compact + CTA focused */}
      {/* Hero - Logo LEFT + Content CENTER + Floating Image RIGHT */}
<section className="home-hero">
  <div className="hero-left">
    <div className="hero-logo-circle">
      <img src="https://mostvaluedbusiness.com/wp-content/uploads/2023/12/Successful-Student.webp" alt="CRACKIT-AI" />
    </div>
  </div>
  
  <div className="hero-center">
    <div className="hero-badge">CRACKIT-AI</div>
    <div className="hero-text">
      <h1>Boost your confidence, <br /> ace the job interview</h1>
      <p>Practice real interview questions with instant AI feedback. Tailored to your job role.</p>
      <button onClick={handleLogout} className="cta-button">
        Start Free Practice → 
      </button>
      <p className="trusted">Trusted by 50,000+ job seekers worldwide</p>
    </div>
  </div>
  
  <div className="hero-right-floating">
    <div className="floating-image">
      <img src="https://www.freeiconspng.com/uploads/success-icon-4.png" alt="Interview success" />
    </div>
  </div>
</section>


      {/* Comparison - Full bleed impact */}
      <section className="comparison-section">
        <div className="comparison-container">
          <div className="comparison-cards">
            <h1>Make your next job interview
stress-free thanks to CrackIt AI</h1>
            <div className="card-wrapper">
              <div className="comparison-card without-ai">
                <h4>Without AI Preparation</h4>
                <ul>
                  <li><span className="status unprepared">Unprepared</span></li>
                  <li><span className="status nervous">Nervous</span></li>
                  <li><span className="status ghosted">Ghosted</span></li>
                </ul>
              </div>
            </div>
            <div className="card-wrapper">
              <div className="comparison-card with-ai">
                <h4>With Interviews by AI</h4>
                <ul>
                  <li><span className="status ready">Organized & Ready</span></li>
                  <li><span className="status confident">Confident Answers</span></li>
                  <li><span className="status offers">Get The Offer</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works - Punchier */}
      <section className="how-it-works">
        <h2>How It Works </h2>
        <p>Give yourself an unfair advantage in interviews
Wouldn't it be nice to know which questions the recruiters will ask you (and how to answer them) before the interview?</p>

        <div className="stats">
          <div className="stat">
            <span className="stat-number">1000+</span>
            <span>Questions with Answer</span>
          </div>
          <div className="stat">
            <span className="stat-number">Unlimited</span>
            <span>Pro Plan</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span>AI Coach</span>
          </div>
        </div>
      </section>

      {/* Steps - More compact */}
      <section className="steps-grid">
        <div className="step-card">
          <div className="step-number">01</div>
          <h3>Generate Questions</h3>
          <p>Paste job description → Get tailored questions instantly</p>
        </div>
        <div className="step-card">
          <div className="step-number">02</div>
          <h3>Practice Answering</h3>
          <p>Record audio/text responses under real interview timer</p>
        </div>
        <div className="step-card">
          <div className="step-number">03</div>
          <h3>AI Feedback</h3>
          <p>Instant analysis + STAR method improvements</p>
        </div>
      </section>
<section className="success-stories">
  <div className="stories-header">
    <h2>Success Stories</h2>
    <p>Interviews by AI helped these job seekers and 50,000+ more. You're a mock interview away from your dream job.</p>
  </div>
  
  <div className="stories">
    <div className="story">
      <div className="story-content">
        <div className="story-header">
          <h4>Samantha • Marketing Operations</h4>
        </div>
        <p>"One of the generated questions came up in my real interview yesterday!"</p>
      </div>
      <div className="story-avatar">
        <div className="avatar-circle">
          <img src="https://i.pinimg.com/originals/ff/c7/d1/ffc7d1a0a225589ef595bbef066ecef4.jpg" alt="Henry" />
        </div>
      </div>
      <div className="stars">★★★★★</div>
    </div>
    
    <div className="story">
      <div className="story-content">
        <div className="story-header">
          <h4>Vijay • Software Engineer</h4>
        </div>
        <p>"Helped me ace my tech interviews. Best prep tool ever."</p>
      </div>
      <div className="story-avatar">
        <div className="avatar-circle">
          <img src="https://th.bing.com/th/id/R.7cbb61e174cc8ef4aed94295abf26666?rik=dca2j6KFFtpwSw&riu=http%3a%2f%2f3.bp.blogspot.com%2f-JWrJoO94ULw%2fU32ai9oZgbI%2fAAAAAAAAAMA%2fiv7c8Nz0few%2fs1600%2f59677_295929937180141_436464920_n.jpg&ehk=X1wOVo9pkwEcXAITyLi8Tzb0KdiuWhtkdLW6n6Icznw%3d&risl=&pid=ImgRaw&r=0" alt="Jenny" />
        </div>
      </div>
      <div className="stars">★★★★★</div>
    </div>
    
    <div className="story">
      <div className="story-content">
        <div className="story-header">
          <h4>Charles Burr • UX Designer</h4>
        </div>
        <p>"Prepped me perfectly for my big interview tomorrow."</p>
      </div>
      <div className="story-avatar">
        <div className="avatar-circle">
          <img src="https://tse1.mm.bing.net/th/id/OIP.eiPPrq6HSnNJs2l-FUOvawHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Charles" />
        </div>
      </div>
      <div className="stars">★★★★★</div>
    </div>
  </div>
</section>



      {/* FAQ - Interactive */}
      <section className="faq">
      <div className="faq-header">
        <h2>Frequently Asked Questions</h2>
        
      </div>
      
      <div className="faq-list">
        {faqData.map((faq, index) => (
          <div key={index} className={`faq-item ${activeFAQ === index ? 'active' : ''}`} onClick={() => toggleFAQ(index)}>
    
<div className="faq-item-header">
  <h4>{faq.question}</h4>
  <span className="faq-arrow">▼</span>
</div>

            {activeFAQ === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}

export default Home;
