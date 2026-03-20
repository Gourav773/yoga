// "use client";
// import { useState, useEffect } from "react";
// import { FaMoon } from "react-icons/fa";

// export default function Navbar() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     window.addEventListener("scroll", () => {
//       setScrolled(window.scrollY > 50);
//     });
//   }, []);

//   useEffect(() => {
//     if (darkMode) {
//       document.body.classList.add("dark-mode");
//     } else {
//       document.body.classList.remove("dark-mode");
//     }
//   }, [darkMode]);

//   return (
    
//     <nav  style={{background: "linear-gradient(135deg, #868a8f, #e4ecf7"
//     }} className={`navbar fixed-top px-5 ${scrolled ? "bg-white shadow" : "bg-transparent"}`}>
//       <h4 style={{ color: "var(--primary)" }}></h4>
      
//       <button className="btn" onClick={() => setDarkMode(!darkMode)}>
//         <FaMoon />
//       </button>
//     </nav>
//   );
// }
///////////////////////////////////////////////////////////////////////////////////////////////
// "use client";
// import { useState, useEffect } from "react";
// import { FaMoon } from "react-icons/fa";

// export default function Navbar() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     if (darkMode) {
//       document.body.classList.add("dark-mode");
//     } else {
//       document.body.classList.remove("dark-mode");
//     }
//   }, [darkMode]);

//   return (
//     <>
//       <style>
//         {`
//         .glass-navbar {
//           position: fixed;
//           top: 0;
//           width: 100%;
//           z-index: 999;
//           padding: 12px 40px;

//           display: flex;
//           justify-content: space-between;
//           align-items: center;

//           /* 🔥 Glass Effect */
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(12px);
//           -webkit-backdrop-filter: blur(12px);

//           border-bottom: 1px solid rgba(255, 255, 255, 0.2);
//           transition: all 0.4s ease;
//         }

//         /* Scroll hone ke baad */
//         .glass-navbar.scrolled {
//           background: rgba(255, 255, 255, 0.7);
//           backdrop-filter: blur(15px);
//           box-shadow: 0 8px 25px rgba(0,0,0,0.1);
//         }

//         .logo {
//           font-size: 22px;
//           font-weight: 700;
//           color: #ff7e5f;
//         }

//         .nav-btn {
//           border: none;
//           background: rgba(255,255,255,0.2);
//           backdrop-filter: blur(10px);
//           padding: 8px 12px;
//           border-radius: 50%;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .nav-btn:hover {
//           background: rgba(255,255,255,0.4);
//           transform: scale(1.1);
//         }

//         /* Dark mode */
//         .dark-mode {
//           background-color: #111;
//           color: #fff;
//         }

//         .dark-mode .glass-navbar {
//           background: rgba(0, 0, 0, 0.3);
//           border-bottom: 1px solid rgba(255,255,255,0.1);
//         }

//         .dark-mode .glass-navbar.scrolled {
//           background: rgba(0, 0, 0, 0.7);
//         }
//         `}
//       </style>

//       <nav className={`glass-navbar ${scrolled ? "scrolled" : ""}`}>
        
//         {/* LOGO */}
//         <div className="logo">Ganesh</div>

//         {/* DARK MODE BUTTON */}
//         <button className="nav-btn" onClick={() => setDarkMode(!darkMode)}>
//           <FaMoon />
//         </button>

//       </nav>
//     </>
//   );
// }
///////////////////////////////////////////////////////////////////////////////////////////////
// "use client";
// import { useState, useEffect  } from "react";
// import { FaMoon, FaBars, FaTimes } from "react-icons/fa";

// export default function Navbar() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropdown, setDropdown] = useState(false);

//   // Scroll effect
//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Dark mode
//   useEffect(() => {
//     if (darkMode) {
//       document.body.classList.add("dark-mode");
//     } else {
//       document.body.classList.remove("dark-mode");
//     }
//   }, [darkMode]);

//   return (
//     <>
//       <style>{`
//         .navbar {
//           position: fixed;
//           top: 0;
//           width: 100%;
//           z-index: 999;
//           padding: 15px 40px;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;

//           background: rgba(255,255,255,0.1);
//           backdrop-filter: blur(12px);
//           transition: 0.4s;
//         }

//         .navbar.scrolled {
//           background: rgba(255,255,255,0.7);
//           box-shadow: 0 8px 25px rgba(0,0,0,0.1);
//         }

//         .logo {
//           font-size: 22px;
//           font-weight: bold;
//           color: #ff7e5f;
//         }

//         .nav-links {
//           display: flex;
//           gap: 30px;
//           align-items: center;
//         }

//         .nav-links a {
//           text-decoration: none;
//           color: #333;
//           font-weight: 500;
//           position: relative;
//         }

//         .nav-links a::after {
//           content: "";
//           position: absolute;
//           width: 0%;
//           height: 2px;
//           background: #ff7e5f;
//           left: 0;
//           bottom: -5px;
//           transition: 0.3s;
//         }

//         .nav-links a:hover::after {
//           width: 100%;
//         }

//         /* Dropdown */
//         .dropdown {
//           position: relative;
//           cursor: pointer;
//         }

//         .dropdown-menu {
//           position: absolute;
//           top: 40px;
//           left: 0;
//           background: white;
//           padding: 10px;
//           border-radius: 10px;
//           display: none;
//           flex-direction: column;
//           min-width: 150px;
//           box-shadow: 0 10px 20px rgba(0,0,0,0.1);
//         }

//         .dropdown-menu a {
//           padding: 8px 10px;
//         }

//         .dropdown:hover .dropdown-menu {
//           display: flex;
//         }

//         /* Buttons */
//         .nav-btn {
//           border: none;
//           background: rgba(255,255,255,0.3);
//           padding: 8px 10px;
//           border-radius: 50%;
//           cursor: pointer;
//         }

//         /* Mobile */
//         .menu-icon {
//           display: none;
//           font-size: 22px;
//           cursor: pointer;
//         }

//         @media (max-width: 768px) {
//           .menu-icon {
//             display: block;
//           }

//           .nav-links {
//             position: absolute;
//             top: 70px;
//             left: 0;
//             width: 100%;
//             background: white;
//             flex-direction: column;
//             gap: 20px;
//             padding: 20px;
//             transform: translateY(-200%);
//             transition: 0.4s;
//           }

//           .nav-links.active {
//             transform: translateY(0);
//           }

//           .dropdown-menu {
//             position: static;
//             box-shadow: none;
//           }
//         }

//         /* Dark Mode */
//         .dark-mode {
//           background: #111;
//           color: white;
//         }

//         .dark-mode .navbar {
//           background: rgba(0,0,0,0.4);
//         }

//         .dark-mode .nav-links a {
//           color: white;
//         }

//         .dark-mode .dropdown-menu {
//           background: #222;
//         }
//       `}</style>

//       <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        
//         {/* LOGO */}
//         <div className="logo">Ganesh</div>

//         {/* MENU ICON (MOBILE) */}
//         <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
//           {menuOpen ? <FaTimes /> : <FaBars />}
//         </div>

//         {/* NAV LINKS */}
//         <div  className={`nav-links ${menuOpen ? "active" : ""}`}>
//           <a href="#">Home</a>
//           <a href="#">About</a>

//           {/* DROPDOWN */}
//           <div className="dropdown">
//             <span>Services ▾</span>
//             <div className="dropdown-menu">
//               <a href="#">Yoga</a>
//               <a href="#">Meditation</a>
//               <a href="#">Fitness</a>
//             </div>
//           </div>

//           <a href="#">Contact</a>

//           {/* DARK MODE BUTTON */}
//           <button className="nav-btn" onClick={() => setDarkMode(!darkMode)}>
//             <FaMoon />
//           </button>
//         </div>
//       </nav>
//     </>
//   );
// }
////////////////////////////////////////////////////////////////////////////////////////////
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FaMoon, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 999;
          padding: 15px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          transition: 0.4s;
        }

        .navbar.scrolled {
          background: rgba(255,255,255,0.7);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }

        .logo {
          font-size: 22px;
          font-weight: bold;
          color: #ff7e5f;
        }

        .nav-links {
          display: flex;
          gap: 30px;
          align-items: center;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 500;
          position: relative;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2px;
          background: #ff7e5f;
          left: 0;
          bottom: -5px;
          transition: 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* Dropdown */
        .dropdown {
          position: relative;
          cursor: pointer;
        }

        .dropdown-menu {
          position: absolute;
          top: 40px;
          left: 0;
          background: white;
          padding: 10px;
          border-radius: 10px;
          display: none;
          flex-direction: column;
          min-width: 150px;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }

        .dropdown-menu a {
          padding: 8px 10px;
        }

        .dropdown:hover .dropdown-menu {
          display: flex;
        }

        /* Buttons */
        .nav-btn {
          border: none;
          background: rgba(255,255,255,0.3);
          padding: 8px 10px;
          border-radius: 50%;
          cursor: pointer;
        }

        /* Mobile */
        .menu-icon {
          display: none;
          font-size: 22px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .menu-icon {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            flex-direction: column;
            gap: 20px;
            padding: 20px;
            transform: translateY(-200%);
            transition: 0.4s;
          }

          .nav-links.active {
            transform: translateY(0);
          }

          .dropdown-menu {
            position: static;
            box-shadow: none;
          }
        }

        /* Dark Mode */
        .dark-mode {
          background: #111;
          color: white;
        }

        .dark-mode .navbar {
          background: rgba(0,0,0,0.4);
        }

        .dark-mode .nav-links a {
          color: white;
        }

        .dark-mode .dropdown-menu {
          background: #222;
        }
      `}</style>

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        
        {/* LOGO */}
        <div className="logo">Ganesh</div>

        {/* MOBILE ICON */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* NAV LINKS */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          
          <Link href="/">Home</Link>

          <Link href="/about">About</Link>

          {/* DROPDOWN */}
          <div className="dropdown">
            <span>Services ▾</span>
            <div className="dropdown-menu">
              <Link href="/services/yoga">Yoga</Link>
              <Link href="/services/meditation">Meditation</Link>
              <Link href="/services/fitness">Fitness</Link>
            </div>
          </div>

          <Link href="/contact">Contact</Link>

          {/* DARK MODE */}
          <button className="nav-btn" onClick={() => setDarkMode(!darkMode)}>
            <FaMoon />
          </button>
        </div>
      </nav>
    </>
  );
}
////////////////////////////////////////////////////////////////////////////////////////
