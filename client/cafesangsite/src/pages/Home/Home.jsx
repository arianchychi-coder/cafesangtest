import React, { useState, useEffect, useCallback } from "react";
import Footer from '../../componnets/Footer/Footer'
import Navbar from '../../componnets/Navbar/Navbar'


import "./Home.css"
import { FaArrowLeft } from "react-icons/fa";

function Home() {
   const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
  
    const slides = [
      {
        id: 1,
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80",
        title: "سنگ، هنر، معماری",
        subtitle: "بازارگاه تخصصی خرید و فروش انواع سنگ طبیعی و محصولات سنگی از تولیدکنندگان معتبر",
      },
      {
        id: 2,
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80",
        title: "زیبایی ماندگار از دل سنگ",
        subtitle: "مجموعه‌ای بی‌نظیر از سنگ‌های لوکس و کمیاب برای پروژه‌های خاص معماری و دکوراسیون",
      },
      {
        id: 3,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80",
        title: "طبیعت در دستان شما",
        subtitle: "تجربه‌ای متفاوت از دنیای سنگ‌های طبیعی با کیفیت برتر و قیمت رقابتی",
      },
    ];
  
    const features = [
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        ),
        label: "فروشندگان تاییدشده",
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="3" width="15" height="13" rx="2" />
            <path d="M16 8h4l3 3v5h-7V8z" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        ),
        label: "ارسال ایمن و مطمئن",
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        ),
        label: "تنوع گسترده محصولات",
      },
      {
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0118 0v6" />
            <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
          </svg>
        ),
        label: "پشتیبانی تخصصی",
      },
    ];
  
    const goToSlide = useCallback(
      (index) => {
        if (isAnimating || index === currentSlide) return;
        setIsAnimating(true);
        setCurrentSlide(index);
        setTimeout(() => setIsAnimating(false), 700);
      },
      [isAnimating, currentSlide]
    );
  
    const nextSlide = useCallback(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, [currentSlide, slides.length, goToSlide]);
  
    const prevSlide = useCallback(() => {
      goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }, [currentSlide, slides.length, goToSlide]);
  
    useEffect(() => {
      const timer = setInterval(nextSlide, 6000);
      return () => clearInterval(timer);
    }, [nextSlide]);
  
    const handlePreventNavigate = (e) => e.preventDefault();
  
    return (
      <main>
        <Navbar/>
        <section className="hero-section" dir="rtl">
        {/* Slides Background */}
        <div className="hero-slides">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            >
              <div className="slide-image" style={{ backgroundImage: `url(${slide.image})` }} />
              <div className="slide-overlay" />
              <div className="slide-gradient" />
            </div>
          ))}
        </div>
  
        {/* Content */}
        <div className="hero-content">
          <div className="hero-container">
            <div className="hero-text-wrapper">
              <h1 className="hero-title">
                {slides[currentSlide].title.split("،").map((word, i, arr) => (
                  <span key={i} className="title-word">
                    {word.trim()}
                    {i < arr.length - 1 && <span className="title-comma">،</span>}
                  </span>
                ))}
              </h1>
              <p className="hero-subtitle">
                {slides[currentSlide].subtitle}
              </p>
              <div className="hero-buttons">
                <a href="#" className="btn-primary" onClick={handlePreventNavigate}>
                  <span>مشاهده محصولات</span>
                  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                  </svg>
                </a>
                <a href="#" className="btn-secondary" onClick={handlePreventNavigate}>
                  <span>ثبت‌نام فروشنده</span>
                </a>
              </div>
            </div>
          </div>
        </div>
  
        {/* Features Bar */}
        <div className="hero-features">
          <div className="hero-container">
            <div className="features-grid">
              {features.map((feature, index) => (
                <div className="feature-item" key={index}>
                  <div className="feature-icon">{feature.icon}</div>
                  <span className="feature-label">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
  
        {/* Carousel Controls */}
        <div className="hero-controls">
          <button className="control-btn prev-btn" onClick={prevSlide} aria-label="اسلاید قبلی">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? "active" : ""}`}
                onClick={() => goToSlide(index)}
                aria-label={`اسلاید ${index + 1}`}
              >
                <span className="dot-fill" />
              </button>
            ))}
          </div>
          <button className="control-btn next-btn" onClick={nextSlide} aria-label="اسلاید بعدی">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        </div>
      </section>
      


<section className="description-hero" dir="rtl">

  <div className="description-background">

    <div className="description-container">

      <div className="description-title">
        <h2>از معدن تا بازار جهانی</h2>

        <p>فرصتی برای معرفی، فروش و صادرات</p>
        <p>محصولات سنگی ایران</p>

        <a href="#">
          <span>بخش صادرات</span>
          <FaArrowLeft className="icon" />
        </a>
      </div>

    </div>

  </div>

</section>


      <Footer/>
      </main>
    );
}

export default Home