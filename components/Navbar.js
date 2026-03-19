"use client";
import { useState, useEffect } from "react";
import { FaMoon } from "react-icons/fa";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <nav className={`navbar fixed-top px-5 ${scrolled ? "bg-white shadow" : "bg-transparent"}`}>
      <h4 style={{ color: "var(--primary)" }}>Ganesh Yadav</h4>
      <button className="btn" onClick={() => setDarkMode(!darkMode)}>
        <FaMoon />
      </button>
    </nav>
  );
}