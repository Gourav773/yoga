// "use client";
// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
    

//     <section className="vh-100 d-flex align-items-center justify-content-center text-center">
//       <motion.div
//         initial={{ opacity: 0, y: 60 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         <h1 style={{ fontSize: "60px", color: "var(--primary)" }}>
//           Ganesh
//         </h1>
//         <p className="mt-3" style={{ fontSize: "20px" }}>
//           2 Years Experience | Online & Offline Yoga | Bhopal
//         </p>
//         <button
//           className="btn mt-4 px-4 py-2"
//           style={{
//             backgroundColor: "var(--accent)",
//             border: "none",
//             borderRadius: "30px",
//           }}
//         >
//           Book a Session
//         </button>
//       </motion.div>
//     </section>
//   );
// }
// "use client";
// import { motion } from "framer-motion";
// import Navbar from "../components/Navbar";

// export default function Hero() {
//   return (
//     <>
//     <Navbar/>
//     <>

//     <style>
//       {`
//       /* SECTION */
// .hero-section {
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   background: linear-gradient(135deg, #f5f7fa, #e4ecf7);
//   overflow: hidden;
// }

// /* IMAGE SIDE */
// .hero-image {
//   position: relative;
//   height: 100vh;
//   overflow: hidden;
// }

// .hero-image img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;

//   /* 🔥 Shape */
//   clip-path: ellipse(70% 100% at 20% 50%);
//   transition: transform 0.6s ease;
// }

// .hero-image:hover img {
//   transform: scale(1.08);
// }

// /* overlay */
// .hero-image::after {
//   content: "";
//   position: absolute;
//   inset: 0;
//   background: linear-gradient(
//     to right,
//     rgba(0, 0, 0, 0.4),
//     transparent
//   );
// }

// /* CONTENT */
// .hero-content {
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// /* TITLE */
// .hero-title {
//   font-size: 64px;
//   font-weight: 800;

//   background: linear-gradient(90deg, #ff7e5f, #feb47b);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;

//   letter-spacing: 2px;
// }

// /* TEXT */
// .hero-subtitle {
//   font-size: 18px;
//   line-height: 1.8;
//   color: #444;
//   max-width: 500px;
// }

// /* BUTTON */
// .hero-btn {
//   background: linear-gradient(90deg, #ff7e5f, #feb47b);
//   border: none;
//   border-radius: 50px;
//   padding: 12px 30px;
//   font-size: 16px;
//   color: #fff;
//   font-weight: 600;
//   cursor: pointer;

//   box-shadow: 0 8px 20px rgba(255, 126, 95, 0.4);
//   transition: all 0.3s ease;
// }

// .hero-btn:hover {
//   transform: translateY(-3px);
//   box-shadow: 0 12px 25px rgba(255, 126, 95, 0.6);
// }

// /* RESPONSIVE */
// @media (max-width: 768px) {
//   .hero-section {
//     flex-direction: column;
//   }

//   .hero-title {
//     font-size: 40px;
//     text-align: center;
//   }

//   .hero-subtitle {
//     text-align: center;
//     font-size: 16px;
//   }

//   .hero-content {
//     padding: 30px;
//     text-align: center;
//   }

//   .hero-image {
//     height: 300px;
//   }

//   .hero-image img {
//     clip-path: none;
//   }
// }
      
//       `}
//     </style>
//     <section className="hero-section container-fluid">
//       <div className="row align-items-center">

//         {/* LEFT IMAGE */}
//         <div className="col-md-6 hero-image">
//           <img
//             src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3"
//             alt="Yoga"
//           />
//         </div>

//         {/* RIGHT CONTENT */}
//         <div className="col-md-6 hero-content px-5">
//           <motion.div
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <h1 className="hero-title">Ganesh</h1>

//             <p className="hero-subtitle mt-3">
//               Certified Yoga Trainer with 2+ Years of Experience.  
//               Transform your body and mind with personalized Yoga Sessions.  
//               Available for both Online & Offline classes in Bhopal.
//             </p>

//             <button className="hero-btn mt-4">
//               Book a Session
//             </button>
//           </motion.div>
//         </div>

//       </div>
//     </section></></>
//   );
// }
// "use client";
// import { motion } from "framer-motion";
// import { useState, useEffect } from "react";


// export default function Hero() {

//   // 🔥 Images array
//   const images = [
//     "https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
//     "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
  
//   ];

//   const [currentImage, setCurrentImage] = useState(0);

  
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % images.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* <Navbar /> */}

//       <style>
//         {`
//         .hero-section {
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           background: linear-gradient(135deg, #4ee5e0, #e4ecf7);
//           overflow: hidden;
//         }

//         .hero-image {
//           position: relative;
//           height: 100vh;
//           overflow: hidden;
//         }

//         .hero-image img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           clip-path: ellipse(70% 100% at 20% 50%);
//           transition: opacity 1s ease-in-out, transform 0.6s ease;
//         }

//         .hero-image:hover img {
//           transform: scale(1.08);
//         }

//         .hero-image::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(
//             to right,
//             rgba(0, 0, 0, 0.4),
//             transparent
//           );
//         }

//         .hero-content {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .hero-title {
//           font-size: 64px;
//           font-weight: 800;
//           background: linear-gradient(90deg, #ff7e5f, #feb47b);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           letter-spacing: 2px;
//         }

//         .hero-subtitle {
//           font-size: 18px;
//           line-height: 1.8;
//           color: #444;
//           max-width: 500px;
//         }

//         .hero-btn {
//           background: linear-gradient(90deg, #ff7e5f, #feb47b);
//           border: none;
//           border-radius: 50px;
//           padding: 12px 30px;
//           font-size: 16px;
//           color: #fff;
//           font-weight: 600;
//           cursor: pointer;
//           box-shadow: 0 8px 20px rgba(255, 126, 95, 0.4);
//           transition: all 0.3s ease;
//         }

//         .hero-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 12px 25px rgba(255, 126, 95, 0.6);
//         }

//         @media (max-width: 768px) {
//           .hero-section {
//             flex-direction: column;
//           }

//           .hero-title {
//             font-size: 40px;
//             text-align: center;
//           }

//           .hero-subtitle {
//             text-align: center;
//             font-size: 16px;
//           }

//           .hero-content {
//             padding: 30px;
//             text-align: center;
//           }

//           .hero-image {
//             height: 300px;
//           }

//           .hero-image img {
//             clip-path: none;
//           }
//         }
//         `}
//       </style>

//       <section className="hero-section container-fluid">
//         <div className="row align-items-center">

//           {/* LEFT IMAGE */}
//           <div className="col-md-6 hero-image">
//             <img
//               key={currentImage} // 🔥 important for smooth change
//               src={images[currentImage]}
//               alt="Yoga"
//             />
//           </div>

//           {/* RIGHT CONTENT */}
//           <div className="col-md-6 hero-content px-5">
//             <motion.div
//               initial={{ opacity: 0, x: 80 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 1 }}
//             >
//               <h1 className="hero-title">Ganesh</h1>

//               <p className="hero-subtitle mt-3">
//                 Certified Yoga Trainer with 2+ Years of Experience.  
//                 Transform your body and mind with personalized Yoga Sessions.  
//                 Available for both Online & Offline classes in Bhopal.
//               </p>

//               <button className="hero-btn mt-4">
//                 Book a Session
//               </button>
//             </motion.div>
//           </div>

//         </div>
//       </section>
//     </>
//   );
// }
////////////////////////////////////////////////////////////////////////////////////
"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {

  const images = [
    "https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>
        {`
        /* 🔥 Scoped CSS (no conflict) */
        .hero-wrapper {
          width: 100%;
          overflow: hidden;
        }

        .hero-section-custom {
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #4ee5e0, #e4ecf7);
        }

        .hero-row {
          display: flex;
          flex-wrap: wrap;
          width: 100%;
        }

        /* IMAGE */
        .hero-image-custom {
          flex: 1;
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        .hero-image-custom img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 1s ease-in-out, transform 0.6s ease;
          clip-path: ellipse(70% 100% at 20% 50%);
        }

        .hero-image-custom:hover img {
          transform: scale(1.05);
        }

        .hero-image-custom::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.4), transparent);
        }

        /* CONTENT */
        .hero-content-custom {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .hero-title-custom {
          font-size: 60px;
          font-weight: 800;
          background: linear-gradient(90deg, #ff7e5f, #feb47b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle-custom {
          font-size: 18px;
          line-height: 1.7;
          color: #444;
          max-width: 500px;
        }

        .hero-btn-custom {
          margin-top: 20px;
          background: linear-gradient(90deg, #ff7e5f, #feb47b);
          border: none;
          border-radius: 50px;
          padding: 12px 30px;
          color: white;
          cursor: pointer;
        }

        /* 🔥 RESPONSIVE */
        @media (max-width: 992px) {
          .hero-title-custom {
            font-size: 45px;
          }
        }

        @media (max-width: 768px) {
          .hero-row {
            flex-direction: column;
          }

          .hero-image-custom {
            min-height: 300px;
          }

          .hero-image-custom img {
            clip-path: none;
          }

          .hero-content-custom {
            text-align: center;
            padding: 20px;
          }

          .hero-title-custom {
            font-size: 32px;
          }

          .hero-subtitle-custom {
            font-size: 15px;
          }
        }
        `}
      </style>

      <div className="hero-wrapper">
        <section className="hero-section-custom">
          <div className="hero-row">

            {/* IMAGE */}
            <div className="hero-image-custom">
              <img
                key={currentImage}
                src={images[currentImage]}
                alt="Yoga"
              />
            </div>

            {/* CONTENT */}
            <div className="hero-content-custom">
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <h1 className="hero-title-custom">Ganesh</h1>

                <p className="hero-subtitle-custom">
                  Certified Yoga Trainer with 2+ Years of Experience.  
                  Transform your body and mind with personalized Yoga Sessions.  
                  Available for both Online & Offline classes in Bhopal.
                </p>

                <button className="hero-btn-custom">
                  Book a Session
                </button>
              </motion.div>
            </div>

          </div>
        </section>
      </div>
    </>
  );
}