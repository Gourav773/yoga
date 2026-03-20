// "use client";
// import { motion } from "framer-motion";
// import Image from "next/image";


// export default function About() {
//   return (
//     <section className="container py-5">
//       <motion.div
//         className="row align-items-center"
//         initial={{ opacity: 0, y: 60 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//       >
//         <div className="col-md-6">



//    <Image 
//   src="/images/yogas.jpg.webp" 
//   alt="Hero"
//   width={300}
//   height={300}
//   style={{
//     borderRadius: "50%",
//     objectFit: "cover"
//   }}
// />
//         </div>

//         <div className="col-md-6 mt-4 mt-md-0">
//           <h2 style={{ color: "var(--primary)" }}>About Me</h2>
//           <p className="mt-3">
//             I am Ganesh Yadav, a passionate yoga instructor with 2 years of
//             experience in online and offline training. My mission is to help
//             people transform their body and calm their mind through disciplined
//             practice and mindful breathing.
//           </p>

//           <div className="p-4 mt-3 rounded-4 shadow"
//             style={{
//               background: "rgba(255,255,255,0.6)",
//               backdropFilter: "blur(10px)"
//             }}
//           >
//             <p><strong>Experience:</strong> 2 Years</p>
//             <p><strong>Location:</strong> Bhopal</p>
//             <p><strong>Mode:</strong> Online & Offline</p>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }
////////////////////////////////////////////////////////////////////////////////////////////////
"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <>
    <style>
     {
      `
      /* Heading */
.about-title {
  font-size: 2.5rem;
  font-weight: 700;
  display: inline-block;
}

/* A letter styling */
.about-a {
  color: #ff5733;
  font-weight: 900;
  font-size: 3rem;
}

/* underline line */
.title-line {
  width: 80px;
  height: 4px;
  background: linear-gradient(to right, #ff5733, #4f46e5);
  margin-top: 5px;
  border-radius: 10px;
}

/* Trapezium Image */
.trap-wrapper {
  display: inline-block;
  overflow: hidden;
  clip-path: polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%);
  border: 5px solid #4f46e5;
  border-radius: 20px;
}

/* Image */
.trap-img {
  object-fit: cover;
  transition: 0.4s;
}

.trap-img:hover {
  transform: scale(1.1);
}

/* Card */
.about-card {
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(15px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: 0.3s;
}

.about-card:hover {
  transform: translateY(-5px);
}`
     }
    </style>
    
    <section className="about-section container py-5">
      <motion.div
        className="row align-items-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        {/* Image */}
        <div className="col-md-6 text-center">
          <div className="trap-wrapper">
            <Image
              src="/images/yogas.jpg.webp"
              alt="Yoga"
              width={350}
              height={350}
              className="trap-img"
            />
          </div>
        </div>

        {/* Content */}
        <div className="col-md-6 mt-4 mt-md-0">
          
          <h2 className="about-title">
            <span className="about-a">A</span>bout Me
          </h2>
          <div className="title-line"></div>

          <p className="about-text mt-3">
            <strong>
              I am Ganesh Yadav, a passionate yoga instructor with 2 years of
              experience in online and offline training.
            </strong>
          </p>

          <p className="about-subtext">
            <strong>
              My mission is to help people transform their body and calm their
              mind through disciplined practice and mindful breathing.
            </strong>
          </p>

          <div className="about-card p-4 mt-4">
            <p><strong>Experience:</strong> 2 Years</p>
            <p><strong>Location:</strong> Bhopal</p>
            <p><strong>Mode:</strong> Online & Offline</p>
          </div>

        </div>
      </motion.div>
    </section></>
  );
}