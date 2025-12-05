import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import './Service.Detail.css';

const services = [
  {
    title: "Electric",
    image: "/images/electric.jpg",
    desc: "Complete electrical diagnostics for cars, SUVs, and commercial vehicles. Includes scanning, wiring repair, fuse replacement, and in-depth system analysis.",
    features: [
      "Full electrical troubleshooting",
      "ECU scanning & programming",
      "Headlight & indicator repair",
      "Battery inspection"
    ],
  },
  {
    title: "Auto Electrical Service (Heavy & Light)",
    image: "/images/auto-electrical.jpg",
    desc: "Full auto-electric repair for both light and heavy vehicles using modern diagnostic tools.",
    features: [
      "Heavy vehicle wiring",
      "Light vehicle electrical fixing",
      "Fault code scanning",
      "Trailer & truck electrical setups"
    ],
  },
  {
    title: "Repair of Starter Motor (Rewinding)",
    image: "/images/starter-motor.jpg",
    desc: "Expert rewinding and complete repair of all starter motors with guaranteed performance.",
    features: [
      "Starter motor rewinding",
      "Carbon brush replacement",
      "Armature repair",
      "Solenoid service"
    ],
  },
  {
    title: "Repair of Alternator (Rewinding)",
    image: "/images/alternator.jpg",
    desc: "Alternator repair, complete rewinding, and voltage output restoration for any model.",
    features: [
      "Alternator rewinding",
      "Regulator repair",
      "Bearing replacement",
      "Charging system diagnostics"
    ],
  },
  {
    title: "Auto Electrical Spare Parts",
    image: "/images/spare-parts.jpg",
    desc: "High-quality spare parts for all vehicle models—original and premium aftermarket.",
    features: [
      "Alternators",
      "Starter motors",
      "Wiring kits",
      "Sensors & electrical modules"
    ],
  }
];

export default function ServiceDetails() {
  const { serviceID } = useParams();
  const navigate = useNavigate();

  const index = Number(serviceID);
  const service = services[index];

  // Handle invalid/undefined service IDs
  if (!service) {
    return (
      <div className="service-details">
        <h2>Service Not Found</h2>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="service-details">
      <img src={service.image} alt={service.title} className="details-img" />

      <div className="details-content">
        <h1>{service.title}</h1>
        <p className="details-desc">{service.desc}</p>

        <h3>Main Features</h3>
        <ul className="feature-list">
          {service.features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>

        <button className="btn-primary" onClick={() => navigate("/Apointmentpage")}>
          Book Appointment
        </button>
      </div>
    </div>
  );
}
