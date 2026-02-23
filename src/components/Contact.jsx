
import { Link } from "react-router-dom"

const Contact = () => {
  return (
    <>
     <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <br></br>
    </div>
       <div className="contact-page">
          {/* Hero Section */}
          <section className="contact-hero">
          <h1 class="h1">Let’s Connect</h1>
        <p class="para">
          Have a question, an idea, or just want to say hello?  
          I’d love to hear from you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        {/* Info Card */}
        <div className="contact-info">
          <h2 class="h2"> Get in Touch</h2>
          <p class="para2">
            Feel free to reach out for collaborations, queries, or opportunities.
            I’m always open to meaningful conversations and exciting ideas.
          </p>

          <ul class="extra">
            <li class="info">Email: hello@example.com</li>
            <li class="info">Phone: +91 98765 43210</li>
            <li class="info">Location: India</li>
          </ul>
        </div>

        {/* Form Card */}
        <div className="contact-form-card">
          <h2 class="h1">Send a Message</h2>
          <form >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer Line */}
      <footer className="contact-footer">
        <p class="para">✨ Every great connection starts with a simple hello.</p>
      </footer>
    </div>
    </>
  );
};

export default Contact;