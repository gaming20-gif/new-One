import React from "react";
import im2 from "./img/abaut img/a6.jpg";
import im3 from "./img/feature img/f3.png";
import im4 from "./img/feature img/f4.png";
import im5 from "./img/feature img/f5.png";
import im6 from "./img/feature img/f6.png";
import "./About.css";
const About = () => {
  return (
    <div>
      <section id="page-header" class="about-header">
        <h2>#KnowUs</h2>
        <p>Connecting buyers with top-quality goods.</p>
      </section>
      <section id="about-head" class="section-p1">
        <img src={im2} alt="" />

        <div className="who">
          <h2 style={{marginBottom:"15px"}}>Who We Are?</h2>
          <p style={{marginBottom:"15px"}}>
            We are a passionate team dedicated to transforming. Our mission is
            to bring you high-quality products, unbeatable deals, and seamless
            service—all in one place. Whether you're looking for the latest
            trends, trusted essentials, or exclusive finds, we make shopping
            simple, secure, and satisfying. With customer satisfaction at the
            heart of everything we do.
          </p>

          <abbr title="" style={{marginBottom:"33px"}}>
            Shop smarter with curated collections and top-rated brands, tailored
            to meet your lifestyle needs.
          </abbr>

          <br />
          <br />
           
          <marquee bgcolor="#ccc" loop="-1" scrollamount="5" width="100%">
            Exclusive offers and best-selling products — only at your favorite
            store!
          </marquee>
        </div>
      </section>
         <section id="feature" class="section-p1">
        <div class="fe-box">
            <img src={im3} alt=""/>
            <h6>Save Money</h6>
        </div>
        <div class="fe-box">
            <img src={im4} alt=""/>
            <h6>Promotions</h6>
        </div>
        <div class="fe-box">
            <img src={im5} alt=""/>
            <h6>Happy Sell</h6>
        </div>
        <div class="fe-box">
            <img src={im6} alt=""/>
            <h6>F24/7 Support</h6>
        </div>

    </section>
    </div>
  );
};

export default About;
