"use client";
import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Ganesh sir helped me improve flexibility and reduce stress. Amazing experience!"
    },
    {
      name: "Neha Verma",
      text: "Very professional and supportive trainer. Highly recommended for beginners."
    },
    {
      name: "Amit Patel",
      text: "Online sessions are well structured and easy to follow. Great results in 3 months."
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
          What My Students Say
        </motion.h2>

        <div className="row mt-5">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="col-md-4 mb-4"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div
                className="p-4 rounded-4 shadow testimonial-card"
                style={{
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(10px)"
                }}
              >
                <p>{review.text}</p>
                <h6 className="mt-3" style={{ color: "var(--primary)" }}>
                  — {review.name}
                </h6>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}