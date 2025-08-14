import "./Shop.css";
import NewProSho from "./newProSho";
import im1 from "./img/pain-shirt/sp1.jpeg";
import im2 from "./img/pain-shirt/sp2.jpeg";
import im3 from "./img/pain-shirt/ps3.webp";
import im4 from "./img/pain-shirt/ps4.webp";
import im5 from "./img/pain-shirt/ps5.webp";
import im6 from "./img/pain-shirt/ps6.webp";
import im7 from "./img/pain-shirt/sp7.jpeg";
import im8 from "./img/pain-shirt/ps8.webp";
const Shop = () => {
  return (
    <>
      <div className="shop">
        <h1 className="heading">Welcome to Over Shop</h1>
        <p className="para">Quality goods, friendly service, visit us today!</p>
      </div>

      <section id="product">
        <div class="prod">
          <div class="pro-containe">
            <img src={im1} alt="Adidas T-shirt" />
            <div class="desc">
              <span>Fashion</span>
              <h5>White Shirt with Dark Blue Jeans</h5>
              <h4>Only 1600rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im4} alt="Adidas T-shirt" />
            <div class="desc">
              <span>Urbano Plus </span>
              <h5>Fit Washed Spread Collar Casual Shirt</h5>
              <h4>only on 800rs.</h4>
            </div>
          </div>

          <div class="pro-containe">
            <img src={im2} alt="Nike Sneakers" />
            <div class="desc">
              <span>Fashion Hub</span>
              <h5>Three Light blue Shirt And Dark Blue Jeans</h5>
              <h4>Only on 1400rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im3} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men Printed Round Neck PolyYester Grey T-Shirt</h5>
              <h4>Only 750rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im5} alt="Puma Hoodie" />
            <div class="desc">
              <span>Fashion</span>
              <h5>Men's Regular Formal Shirt </h5>
              <h4>only 1000rs.</h4>
            </div>
          </div>
          <di class="pro-containe">
            <img src={im6} alt="Puma Hoodie" />
            <div class="desc">
              <span>Jackbella</span>
              <h5>Self Design Spread Collar Casual Shirt</h5>
              <h4>only on 750rs.</h4>
            </div>
          </di>                                                                                              
          <div class="pro-containe">
            <img src={im7} alt="Puma Hoodie" />
            <div class="desc">
              <span>Vastrado</span>
              <h5>White Formal Shirt With Light BLue Jeans</h5>
              <h4>Only 1700rs.</h4>
            </div>
          </div>
          <div class="pro-containe">
            <img src={im8} alt="Puma Hoodie" />
            <div class="desc">
  
              <span>D Finish</span>
              <h5>Men Regular Fit Solid Spread</h5>
              <h4>Only 1800rs.</h4>
            </div>
          </div>
        </div>
      </section>
       <NewProSho/>
    </>
  );
};

export default Shop;
