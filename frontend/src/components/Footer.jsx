import React from "react";
import {
  Phone,
  Mail,
  GitHub,
  LinkedIn,
  YouTube,
  Instagram,
} from "@mui/icons-material";
import "../componentStyles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Section1 */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>
            <Phone fontSize="small" />
            Phone : +919777883353
          </p>
          <p>
            <Mail fontSize="small" />
            Email : swagatpatel261096@gmail.com
          </p>
        </div>

        {/* Section2 */}
        <div className="footer-section social">
          <h3>Follow me</h3>
          <div className="social-links">
            <a href="" target="_blank">
              <GitHub className="social-icon" />
            </a>
            <a href="" target="_blank">
              <LinkedIn className="social-icon" />
            </a>
            <a href="" target="_blank">
              <YouTube className="social-icon" />
            </a>
            <a href="" target="_blank">
              <Instagram className="social-icon" />
            </a>
          </div>
        </div>

        {/* Section3 */}
        <div className="footer-section about">
          <h3>About</h3>
          <p>
            Welcome to our e-commerce platform, a one-stop destination designed
            to provide a seamless online shopping experience.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 SwagatCoding . All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
