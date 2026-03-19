"use client";
import { motion } from "framer-motion";
import { FaSpa, FaFire, FaLeaf, FaVideo } from "react-icons/fa";

export default function Classes() {
  const classes = [
    {
      title: "Hatha Yoga",
      icon: <FaSpa size={40} />,
      desc: "Improve flexibility, balance and breathing techniques."
    },
    {
      title: "Power Yoga",
      icon: <FaFire size={40} />,
      desc: "High-energy yoga to build strength and stamina."
    },
    {
      title: "Meditation",
      icon: <FaLeaf size={40} />,
      desc: "Calm your mind and reduce stress naturally."
    },
    {
      title: "Online Training",
      icon: <FaVideo size={40} />,
      desc: "Join live online sessions from anywhere."
    }
  ];

  return (
    <section className="py-5" style={{ background: "var(--bg-light)" }}>
      <div className="container text-center">
        <motion.h2
          style={{ color: "var(--primary)" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Classes
        </motion.h2>

        <div className="row mt-5">
          {classes.map((item, index) => (
            <motion.div
              key={index}
              className="col-md-3 mb-4"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div
                className="p-4 rounded-4 shadow class-card"
                style={{
                  background: "#fff",
                  transition: "all 0.3s ease"
                }}
              >
                <div style={{ color: "var(--accent)" }}>
                  {item.icon}
                </div>
                <h5 className="mt-3">{item.title}</h5>
                <p className="mt-2">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}