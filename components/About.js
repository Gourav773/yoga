"use client";
import { motion } from "framer-motion";
import Image from "next/image";


export default function About() {
  return (
    <section className="container py-5">
      <motion.div
        className="row align-items-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="col-md-6">



   <Image 
  src="/images/hero.jpg" 
  alt="Hero"
  width={400}
  height={400}
  style={{
    borderRadius: "50%",
    objectFit: "cover"
  }}
/>
        </div>

        <div className="col-md-6 mt-4 mt-md-0">
          <h2 style={{ color: "var(--primary)" }}>About Me</h2>
          <p className="mt-3">
            I am Ganesh Yadav, a passionate yoga instructor with 2 years of
            experience in online and offline training. My mission is to help
            people transform their body and calm their mind through disciplined
            practice and mindful breathing.
          </p>

          <div className="p-4 mt-3 rounded-4 shadow"
            style={{
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(10px)"
            }}
          >
            <p><strong>Experience:</strong> 2 Years</p>
            <p><strong>Location:</strong> Bhopal</p>
            <p><strong>Mode:</strong> Online & Offline</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}