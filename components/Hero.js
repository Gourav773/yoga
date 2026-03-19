"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="vh-100 d-flex align-items-center justify-content-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 style={{ fontSize: "60px", color: "var(--primary)" }}>
          Ganesh Yadav
        </h1>
        <p className="mt-3" style={{ fontSize: "20px" }}>
          2 Years Experience | Online & Offline Yoga | Bhopal
        </p>
        <button
          className="btn mt-4 px-4 py-2"
          style={{
            backgroundColor: "var(--accent)",
            border: "none",
            borderRadius: "30px",
          }}
        >
          Book a Session
        </button>
      </motion.div>
    </section>
  );
}