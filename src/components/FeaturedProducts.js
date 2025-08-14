import React from "react";
import "./FeaturedProducts.css";
import { Link} from "react-router-dom";
import f1 from "./img/product/f1.jpg";
import f2 from "./img/pant/p8.jpg";
import f3 from "./img/product/f3.jpg";
import f4 from "./img/pain-shirt/ps8.webp";
import f5 from "./img/pain-shirt/sp2.jpeg";
import f6 from "./img/product/f6.jpg";
import f7 from "./img/product/f7.jpg";
import f8 from "./img/pain-shirt/ps3.webp";




const FeaturedProducts = () => {
  return (
    <>
    <section id="product1" className="section-p1">
      <h2>Featured Products</h2>
      <p>Summer Collection New Modern Design</p>
      <div className="pro-container">
          <div className="pro">
            <img src={f1} alt="product" />
            <div className="des">
              <span>adidas</span>
              <h5>Cartoon Astronaut T-shirts</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 900rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f2} alt="product" style={{height:"38.5vh"}} />
            <div className="des">
              <span>Glitchez</span>
              <h5>Men Jogger Fir Mid Rise</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                    
              </div>
              <h4>Only 1200rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f3} alt="product" />
            <div className="des">
              <span>adidas</span>
              <h5>Cartoon Astronaut T-shirts</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 1150rs.</h4>
            </div>
          </div> 
          <div className="pro">
            <img src={f4} alt="product" />
            <div className="des">
                <span>D Finish</span>
              <h5>Men Regular Fit Solid Spread</h5>
              
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 1800rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f5} alt="product"  style={{objectFit:"cover", height:"38.5vh",}}/>
            <div className="des">
              <span>Jaar fashion</span>
              <h5>Rise blue Jeans - Men Reguler Fit solid</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 800rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f6} alt="product" />
            <div className="des">
              <span>Jackbella</span>
              <h5>Self Design Spread Collar Casual Shirt</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  {/* <i className="fas fa-star" ></i>      */}
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 1000rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f7} alt="product" />
            <div className="des">
              <span>Denim Look</span>
              <h5>Men Loose Fit Mid Rise Light Gray Jeans</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>        
              </div>
              <h4>Only 800rs.</h4>
            </div>
          </div>
          <div className="pro">
            <img src={f8} alt="product"  style={{objectFit:"cover", height:"38.5vh",}}/>
            <div className="des">
              <span>Fashion</span>
              <h5>Men Printed Round Neck PolyYester Grey T-Shirt</h5>
              <div className="star">
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>     
                  <i className="fas fa-star" ></i>            
              </div>
              <h4>Only 750rs.</h4>
            </div>
          </div>
      </div>
       <button class="white1"> <Link to="/shop" className="color1" style={{textDecoration:"none"}}>View Shop</Link></button>
    </section>
    <section id="sm-banner" class="section-p1">
        <div class=" banner-box2">
            <h4>spring/summer</h4>
            <h2>upcomming season</h2>
            <span>The best classic dress is on sale at cara</span>
            <button class="whitee"> <Link to="/shop" style={{textDecoration:"none", color:"white"}}>Collection</Link></button>
        </div>
    </section>
     <section id="banner3">
        <div class="banner-box">
            <h2>SEASONAL SALE</h2>
            <h3>Winter Collection -30% OFF</h3>
        </div>
        <div class="banner-box banner-box3">
            <h2>SHIRTS</h2>
            <h3>New Trendy Prints</h3>
        </div>
    </section>
    </>
  );
};

export default FeaturedProducts;
