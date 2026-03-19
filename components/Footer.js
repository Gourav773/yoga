// "use client";
// import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <footer className="py-5 mt-5" style={{ background: "var(--primary)", color: "#fff" }}>
//       <div className="container text-center">
//         <h4 className="mb-3">Ganesh Yadav</h4>
//         <p>2 Years Experience | Online & Offline Yoga | Bhopal</p>

//         <div className="d-flex justify-content-center gap-4 mt-3">
//           <a href="#" className="social-icon"><FaInstagram /></a>
//           <a href="#" className="social-icon"><FaFacebookF /></a>
//           <a href="#" className="social-icon"><FaYoutube /></a>
//         </div>

//         <hr className="my-4" style={{ opacity: 0.3 }} />

//         <p className="mb-0">
//           © {new Date().getFullYear()} Ganesh Yadav. All Rights Reserved.
//         </p>
//       </div>
//     </footer>
//   );
// }


"use client";
import { FaInstagram, FaFacebookF, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="py-5 mt-5"
      style={{ background: "var(--primary)", color: "#fff" }}
    >
      <div className="container">
        <div className="row text-center text-md-start">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h4>Ganesh Yadav</h4>
            <p>
              2 Years Experience | Online & Offline Yoga | Bhopal
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Home</a></li>
              <li><a href="#" className="text-white text-decoration-none">About</a></li>
              <li><a href="#" className="text-white text-decoration-none">Classes</a></li>
              <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5>Contact</h5>
            <p><FaPhone /> +91 9876543210</p>
            <p><FaEnvelope /> ganesh@email.com</p>
            <p><FaMapMarkerAlt /> Bhopal</p>
          </div>

          {/* Social */}
          <div className="col-md-3 mb-4 text-center text-md-start">
            <h5>Follow</h5>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-2">
              <a href="#" className="text-white fs-5"><FaInstagram /></a>
              <a href="#" className="text-white fs-5"><FaFacebookF /></a>
              <a href="#" className="text-white fs-5"><FaYoutube /></a>
            </div>
          </div>

        </div>

        <hr className="my-4" style={{ opacity: 0.3 }} />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} Ganesh Yadav. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}