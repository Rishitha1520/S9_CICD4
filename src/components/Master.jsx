import { Link } from "react-router-dom"
import "../components/styles.css"

function Master(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <br></br>
        </div> 
         <section className="services">
      <h2>Our Expertise</h2>
      <div className="service-box">
        <div>Living Room Design</div>
        <div>Modular Kitchen</div>
        <div>Bedroom Interiors</div>
        <div>Office & Workspace</div>
      </div>
    </section>       
        </>
    )
}

export default Master
