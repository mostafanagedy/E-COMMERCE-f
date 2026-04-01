import React, { useState } from "react";
import { Carousel, Container, Row, Col } from "react-bootstrap";

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/images/pink-chair.png",
      title: "New Furniture Collection",
      subtitle: "Trends in 2020",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.",
      discount: "50% off",
      accent: "#fb2e86",
    },
    {
      id: 2,
      image: "/images/terracotta-chair.png",
      title: "Luxury Velvet Chair",
      subtitle: "New Arrival 2026",
      description:
        "Experience ultimate comfort with premium terracotta velvet fabric and a statement silhouette.",
      discount: "40% off",
      accent: "#c2410c",
    },
    {
      id: 3,
      image: "/images/beige-chair.png",
      title: "Modern Woven Chair",
      subtitle: "Natural Collection",
      description:
        "Handcrafted with premium woven fabric and solid wood legs for a clean modern finish.",
      discount: "35% off",
      accent: "#9a6b2f",
    },
  ];

  return (
    <section className="hero-section">
      <Container>
        <Carousel
          activeIndex={activeIndex}
          onSelect={(selectedIndex) => setActiveIndex(selectedIndex)}
          indicators={false}
          controls={false}
          interval={5000}
          pause="hover"
          className="hero-carousel"
        >
          {slides.map((slide) => (
            <Carousel.Item key={slide.id}>
              <Row className="hero-slide align-items-center">
                <Col lg={2} className="hero-slide__lamp-col">
                  <img
                    src="/images/lamp.png"
                    alt="Decorative lamp"
                    className="hero-slide__lamp"
                  />
                </Col>

                <Col lg={4} md={6} className="hero-slide__content-col">
                  <div className="hero-slide__content">
                    <p className="hero-slide__eyebrow">
                      Best Furniture For Your Castle....
                    </p>

                    <h1 className="hero-slide__title">
                      {slide.title}
                      <br />
                      {slide.subtitle}
                    </h1>

                    <p className="hero-slide__description">{slide.description}</p>

                    <a href="#" className="hero-slide__cta">
                      Shop Now
                    </a>
                  </div>
                </Col>

                <Col lg={6} md={6} className="hero-slide__media-col">
                  <div className="hero-slide__media">
                    <div className="hero-slide__backdrop" />
                    <div className="hero-slide__discount">{slide.discount}</div>
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="hero-slide__chair"
                    />
                  </div>

                  <div
                    className="hero-carousel-nav hero-carousel-nav--under-image"
                    aria-label="Carousel Navigation"
                  >
                    {slides.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`hero-carousel-dot ${
                          activeIndex === index ? "is-active" : ""
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={activeIndex === index}
                        onClick={() => setActiveIndex(index)}
                      />
                    ))}
                  </div>
                </Col>
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default HeroSection;
