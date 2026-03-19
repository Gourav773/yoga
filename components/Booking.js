"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "Hatha Yoga"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Session Request Submitted Successfully!");
  };

  return (
    <section className="py-5" style={{ background: "#fff" }}>
      <div className="container">
        <motion.div
          className="row justify-content-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="col-md-6">
            <div
              className="p-5 rounded-4 shadow booking-card"
              style={{
                background: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(12px)"
              }}
            >
              <h3 className="text-center mb-4" style={{ color: "var(--primary)" }}>
                Book a Session
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <select
                    className="form-select"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                  >
                    <option>Hatha Yoga</option>
                    <option>Power Yoga</option>
                    <option>Meditation</option>
                    <option>Online Training</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn w-100 py-2"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderRadius: "30px",
                    border: "none"
                  }}
                >
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}