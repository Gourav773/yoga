"use client";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    "/images/yoga1.jpg",
    "/images/yoga2.jpg",
    "/images/yoga3.jpg",
    "/images/yoga4.jpg"
  ];

  return (
    <section className="py-5 parallax-section">
      <div className="container text-center">
        <motion.h2
          style={{ color: "var(--primary)" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Gallery
        </motion.h2>

        <div className="row mt-5">
          {images.map((img, index) => (
            <motion.div
              key={index}
              className="col-md-3 mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="gallery-card">
                <img
                  src={img}
                  alt="Yoga"
                  className="img-fluid rounded-4"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}