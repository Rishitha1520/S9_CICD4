
import { Link } from "react-router-dom"
import living from "../assets/living.jpg";
import kitchen from "../assets/kitchen.jpg";
import bedroom from "../assets/bedroom.jpg";
function Home(){


    return(
        <>
      <div className="head">
          <Link to="/">Main</Link> 
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        <br></br>
       </div>  
       <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>
              Design Your <span>Dream Home</span>
            </h1>
            <p>
              We create elegant, modern, and functional interiors that reflect
              your lifestyle.
            </p>
            <div className="hero-buttons">
              <button className="btn primary">Get Free Consultation</button>
              <button className="btn outline">View Designs</button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="features">
        <div className="feature-card">
          <h3>Luxury Design</h3>
          <p>Premium materials & elegant layouts</p>
        </div>
        <div className="feature-card">
          <h3>Smart Planning</h3>
          <p>Space optimization & 3D visualization</p>
        </div>
        <div className="feature-card">
          <h3>On-Time Delivery</h3>
          <p>Guaranteed quality & punctual work</p>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="portfolio-preview">
        <h2 class="h2">Our Recent Works</h2>
        <div className="portfolio-grid">
          <div
              className="portfolio-box"
              style={{ backgroundImage: `url(${living})` }}
            >
              Living Room
            </div>
            <div
              className="portfolio-box"
              style={{ backgroundImage: `url(${kitchen})` }}
            >
              Modular Kitchen
            </div>
            <div
              className="portfolio-box"
              style={{ backgroundImage: `url(${bedroom})` }}
            >
              Bedroom Interior
            </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <h2>Let’s Build Your Dream Space</h2>
        <p>Book a free design consultation today</p>
        <button className="btn primary">Contact Us</button>
      </section>

    </div>
    </>
    )
}

export default Home