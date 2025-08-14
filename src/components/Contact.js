import React from "react";
import "./Contact.css";
const Contact = () => {
  return (
    <div>
      <section id="page-head" class="about-head">
        <h2>#let's_talk</h2>
        <p> We love to hear from you!</p>
      </section>
      <section id="contact-details" class="section-p1">
        <div class="details">
          <span>GET IN TOUCH</span>
          <h2>Visit our Shop locations or contact us today</h2>
          <h3>Head Office</h3>
          <ul>
            <li>
              <i class="fal fa-map"></i>
              <p>
                Mistri Bording, Near, Anam Ring Rd, Old Dhatia Falia, Bhuj,
                Gujarat 370001
              </p>
            </li>
            <li>
              <i class="far fa-envelope"></i>
              <p>contact@example.com</p>
            </li>
            <li>
              <i class="fas fa-phone-alt"></i>
              <p>+1 234 567 8900</p>
            </li>
            <li>
              <i class="far fa-clock"></i>
              <p>Monday to Saturday: 9:00 AM to 4:00 PM</p>
            </li>
          </ul>
        </div>

        <div class="map">
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.597394769159!2d69.67085927437506!3d23.25076120777603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3950e179410ab03d%3A0x416318362bac0ccf!2sChamunda%20Mens%20Wear!5e1!3m2!1sen!2sin!4v1754129105800!5m2!1sen!2sin" width="600" height="450" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
