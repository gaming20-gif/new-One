import React from "react";
import "./newProSho.css";
import { Link } from "react-router-dom";
import im1 from "./img/product/p-s1.jpg";
import im2 from "./img/product/p-s2.jpg";
import im3 from "./img/pain-shirt/ps5.webp";
import im4 from "./img/pain-shirt/ps6.webp";
import im5 from "./img/pain-shirt/sp7.jpeg";
import im6 from "./img/pain-shirt/ps8.webp";
import im7 from "./img/pain-shirt/ps9.webp";
import im8 from "./img/pain-shirt/ps10.jpeg";
import im9 from "./img/product/n1.jpg";
import im10 from "./img/product/n2.jpg";
import im11 from "./img/product/n3.jpg";
import im12 from "./img/product/n4.jpg";
import im13 from "./img/product/n5.jpg";
import im14 from "./img/product/n6.jpg";
import im15 from "./img/product/n7.jpg";
import im16 from "./img/product/n8.jpg";
import im17 from "./img/pant/p1.jpg";
import im18 from "./img/pant/p2.jpg";
import im19 from "./img/pant/p3.jpg";
import im20 from "./img/pant/p4.jpg";
import im21 from "./img/pant/p5.jpg";
import im22 from "./img/pant/p6.jpg";
import im23 from "./img/pant/p7.jpg";
import im24 from "./img/pant/p8.jpg";
const newProShop = () => {
  return (
    <div>
      <div className="shop1">
        <h1 className="heading1">New Arrivals</h1>
        <p className="para1">New Collection Morden Desing</p>
      </div>
      <section id="product">
        <div class="prod">
          <div class="pro-containe">
            <img src={im1} alt="Puma Hoodie" />
            <div class="desc">
              <span>Jackbella</span>
              <h5>Light blue Shirt with stylis Pant</h5>
              <h4>Only 2300rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im2} alt="Puma Hoodie" />
            <div class="desc">
              <span>Jackbella</span>
              <h5>Dark Blue Shirt And Dark Blue Jeans </h5>
              <h4>Only 1720rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im3} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men's Regular Formal Shirt</h5>
              <h4>Only 1000rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im4} alt="Puma Hoodie" />
            <div class="desc">
              <span>Jackbella</span>
              <h5>Self Design Spread Collar Casual Shirt</h5>
              <h4>Only 750rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im5} alt="Puma Hoodie" />
            <div class="desc">
              <span>Vastrado</span>
              <h5>White Formal Shirt With Light BLue Jeans</h5>
              <h4>Only 1700rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im6} alt="Puma Hoodie" />
            <div class="desc">
              <span>D Finish</span>
              <h5>Men Regular Fit Solid Spread</h5>
              <h4>Only 1800rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im7} alt="Puma Hoodie" />
            <div class="desc">
              <span>Classic Outfit</span>
              <h5>Classic Shirt With Blue Jeans</h5>
              <h4>Only 1950rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im8} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Stylis Dark-BLue Shirt With Light Blue Jeans</h5>
              <h4>Only 2000rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im9} alt="Puma Hoodie" />
            <div class="desc">
              <span>Puma</span>
              <h5>Classic Fit Shirt</h5>
              <h4>Only 800rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im10} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fahion Hub</span>
              <h5> Self Design Casual Shirt</h5>
              <h4>Only 950rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im11} alt="Puma Hoodie" />
            <div class="desc">
              <span>Puma</span>
              <h5>Classic Fit White Shirt</h5>
              <h4>Only 950rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im12} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men's Regular Shirt</h5>
              <h4>Only 650rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im13} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>New Fashion - light Blue Shirt</h5>
              <h4>Only 800rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im14} alt="Puma Hoodie" />
            <div class="desc">
              <span>Puma</span>
              <h5>Classic Fit New Fafhion Pant</h5>
              <h4>Only 1050rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im15} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men's Regular light Brown Shirt</h5>
              <h4>Only 800rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im16} alt="Puma Hoodie" />
            <div class="desc">
              <span>Puma</span>
              <h5>Classic Fit Dark Blue Shirt</h5>
              <h4>Only 850rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im17} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Light Blue Jeans For All</h5>
              <h4>Only 930rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im18} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion Hub</span>
              <h5>Dark Blue Jeans For All</h5>
              <h4>Only 820rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im19} alt="Puma Hoodie" />
            <div class="desc">
              <span>saleas</span>
              <h5>Men's Regular Dark Jeans</h5>
              <h4>1140rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im20} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>New Fashion on Men's wear</h5>
              <h4>Only 1850rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im21} alt="Puma Hoodie" />
            <div class="desc">
              <span>Puma</span>
              <h5>Men's Stylic Look Dark Jeans</h5>
              <h4>Only 1700rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im22} alt="Puma Hoodie" />
            <div class="desc">
              <span>Jackbella</span>
              <h5>Stylis Look For This Pant</h5>
              <h4>Only 1830rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im23} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men's Regular Stlis Jeans </h5>
              <h4>Only 1340rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im24} alt="Puma Hoodie" />
            <div class="desc">
              <span> Glitchez</span>
              <h5>Men Jogger Fir Mid Rise</h5>
              <h4>Only 1200rs.</h4>
            </div>
          </div>
        </div>
      </section>

      <div className="details">
        <h4>Visit Our Shop</h4>
        <p>
          New Fashion - Jeans, Shirt And Pant and Many Product in our Shop to
          Come And Buy.
        </p>
        <button className="btn">
          <Link className="btn-link"
            to="/contact"
          >
            Contact Us
          </Link>
        </button>
      </div>
    </div>
  );
};

export default newProShop;
