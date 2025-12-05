import react from "react";
import "./home.css";
import electricalRepairImg from "../../assets/Gemini_Generated_Image_4gh7fo4gh7fo4gh7.png";
import StarterMotorRewinding from "../../assets/Gemini_Generated_Image_s1k3y2s1k3y2s1k3.png"
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <nav id="navbar">
        <div className="nav-container">
          <div className="logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
            <span>MZBS</span>
          </div>
          <ul className="nav-links">
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#why-us">Why Us</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <div className="auth-buttons">
            <button className="btn-primary" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="btn-primary" onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-container">
          <h1>
            Expert Car Repair in <span className="highlight">Muscat</span>
          </h1>
          <p>
            Quick and effective solutions for all types of vehicle malfunctions.
            Your trusted partner for professional automotive care.
          </p>
          <div className="hero-buttons">
            <button
              className="btn-primary btn-large"
              onClick={() => navigate("/Apointmentpage")}
            >
              Schedule Appointment
            </button>
            <button className="btn-secondary btn-large">Learn More</button>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive car repair solutions for every need</p>
          </div>

          <div className="services-grid">
            {[
              {
                title: "Electric",
                image: "/images/electric.jpg",
                desc: "Complete electrical diagnostics and repair for all types of vehicles.",
              },
              {
                title: "Auto Electrical Service (Heavy & Light)",
                image: electricalRepairImg,
                desc: "Professional electrical repair services for both light and heavy vehicles.",
              },
              {
                title: "Repair of Starter Motor (Rewinding)",
                image: StarterMotorRewinding,
                desc: "Expert rewinding and repair services for all types of starter motors.",
              },
              {
                title: "Repair of Alternator (Rewinding)",
                image: "/images/alternator.jpg",
                desc: "Alternator repair, rewinding, and efficiency restoration services.",
              },
              {
                title: "Auto Electrical Spare Parts",
                image: "/images/spare-parts.jpg",
                desc: "High-quality auto electrical spare parts available for all vehicle models.",
              },
            ].map((service, index) => (
              <div
                className="service-card"
                key={index}
                onClick={() => navigate(`/service/${index}`)}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-img"
                />
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-us" id="why-us">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose UltraTech?</h2>
            <p>Your ideal address for car repair in Muscat</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Professional Technical Team</span>
            </div>
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Latest Equipment & Technology</span>
            </div>
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Accurate Fault Diagnosis</span>
            </div>
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Affordable Pricing</span>
            </div>
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Guaranteed Quality</span>
            </div>
            <div className="feature-item">
              <svg
                className="check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Quick Turnaround Time</span>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p>
                "Excellent service and professional staff. They diagnosed and
                fixed my car issue quickly. Highly recommended!"
              </p>
              <div className="customer-name">Ahmed Al-Balushi</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p>
                "Best car repair center in Muscat! Fair prices and quality work.
                My car runs like new after their service."
              </p>
              <div className="customer-name">Mohammed Al-Said</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p>
                "Professional team with modern equipment. They explained
                everything clearly and completed the work on time."
              </p>
              <div className="customer-name">Salem Al-Rashidi</div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Don't hesitate to contact us to book your appointment now!</p>
              <div className="contact-item">
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div className="contact-details">
                  <div className="label">Phone</div>
                  <div className="value">+968 9233 5757 </div>
                </div>
              </div>
              <div className="contact-item">
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <div className="contact-details">
                  <div className="label">Email</div>
                  <div className="value">info@ultratech.center</div>
                </div>
              </div>
              <div className="contact-item">
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div className="contact-details">
                  <div className="label">Location</div>
                  <div className="value">Muscat, Oman</div>
                </div>
              </div>
              <div className="contact-item">
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div className="contact-details">
                  <div className="label">Working Hours</div>
                  <div className="value">Sat - Thu: 8:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message"></textarea>
              </div>
              <button className="btn-primary">Send Message</button>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2025 MZBS Car Repair. All rights reserved.</p>
      </footer>
    </div>
  );
}
