import React from "react";


const About = () => {
  return (
    <>
    <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <br></br>
    </div>
    <div className="about-content">
          <h1>About Us</h1>
          <p>
            We believe great interiors are a blend of comfort, elegance,
            and functionality. Our designs are thoughtful, timeless,
            and crafted to reflect individuality.
          </p>

          <p>
            With attention to detail and a passion for refined spaces,
            we transform homes into environments that inspire
            everyday living.
          </p>
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img src="/about.jpg" alt="Interior Design" />
        </div>
      
  
    </>
    
  );
};

export default About;
