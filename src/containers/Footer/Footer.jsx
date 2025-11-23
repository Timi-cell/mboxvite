import React from "react";
import Socials from "../../components/Socials/Socials";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="app__footer">
      <Socials />
      <div className="footer__links">
        <a href="">Conditions Of Use</a>
        <a href="">Privacy Policy</a>
        <a href="">Press Room</a>
      </div>
      <p className="footer__copyright">
        © {new Date().getFullYear()} MovieBox by Samuel Aluko
      </p>
    </div>
  );
};

export default Footer;
