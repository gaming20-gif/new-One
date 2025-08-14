import React from "react";
import { Link} from "react-router-dom";
import im1 from "./img/salaimg/sale1.webp";
import im2 from "./img/product/f2.jpg";
import im3 from "./img/product/f4.jpg";
import im4 from "./img/product/f5.jpg";
import im5 from "./img/pain-shirt/ps10.jpeg";
import im6 from "./img/pant/p9.jpg";
import im7 from "./img/pant/p7.jpg";
import im8 from "./img/product/shirt1.avif";
import im9 from "./img/product/shirt2.avif";
import im10 from "./img/product/shirt3.avif";
import im11 from "./img/product/p-s1.jpg";
import im12 from "./img/product/p-s2.jpg";
import "./Sales.css";
const Sales = () => {
  return (
    <div className="top">
      <div id="page" className="about">
        <img src={im1} alt="" />
      </div>

      <section id="productSale">
        <div className="prodSale">
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im2} alt="product" />
            <div className="des">
              <span>adidas</span>
              <h5>Cartoon Astronaut T-shirts</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹720</h4>
                <h4 className="original-price">only ₹900</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im3} alt="product" />
            <div className="des">
              <span>adidas</span>
              <h5>Cartoon Astronaut T-shirts</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹680</h4>
                <h4 className="original-price">only ₹850</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im4} alt="product" />
            <div className="des">
              <span>adidas</span>
              <h5>Cartoon Astronaut T-shirts</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="original-price">only ₹800</h4>
                <h4 className="discounted-price">only ₹1000</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im5} alt="product" />
            <div className="des">
              <span>Fashion</span>
              <h5>Dark Blue Shirt and Light Blue Jeans</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹1640</h4>
                <h4 className="original-price">only ₹2050</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im6} alt="product" />
            <div className="des">
              <span>Fashion Hub</span>
              <h5>New Fashion Three Jeans Dark, Dark Blue and Light Blue</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹960</h4>
                <h4 className="original-price">only ₹1200</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im7} alt="product" />
            <div className="des">
              <span>Fashion Hub</span>
              <h5>Modern Jeans Fashion </h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹1040</h4>
                <h4 className="original-price">only ₹1300</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im8} alt="product" />
            <div className="des">
              <span>Newlook</span>
              <h5>Self Design White Casual Shirt</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹840</h4>
                <h4 className="original-price">only ₹1050</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im9} alt="product" />
            <div className="des">
              <span>Jackbella</span>
              <h5>Men's Regular Formal Shirt</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹760</h4>
                <h4 className="original-price">only ₹950</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im10} alt="product" />
            <div className="des">
              <span>Fashion</span>
              <h5>Chess Design Stylis Shirt</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹960</h4>
                <h4 className="original-price">only ₹1200</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im11} alt="product" />
            <div className="des">
              <span>Jackbella</span>
              <h5>Light blue Shirt with stylis Pant</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹2300</h4>
                <h4 className="original-price">only ₹2760</h4>
              </div>
            </div>
          </div>
          <div className="proSale">
            <div className="discount-badge">20% OFF</div>
            <img src={im12} alt="product" />
            <div className="des">
              <span> Jackbella</span>
              <h5>Dark Blue Shirt And Dark Blue Jeans</h5>
              <div className="star">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <div className="price">
                <h4 className="discounted-price">only ₹1720</h4>
                <h4 className="original-price">only ₹2150</h4>
              </div>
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

export default Sales;
