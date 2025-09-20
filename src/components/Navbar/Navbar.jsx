import React from "react";
import "./Navbar.css";
import { IoLogoInstagram } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <section className="navbar">
      <div className="navbar-one">
        <motion.img
          src="https://i.postimg.cc/fWm8t1H5/Picsart-24-01-11-15-54-12-183.png"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="navbar-logo"
        />
      </div>

      {/* Social icons */}
      <div className="navbar-socials">
        <motion.div
          className="nav-social-media-icon instagram"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{
            rotate: [0, -10, 10, -10, 10, 0],
            transition: { duration: 0.4 },
          }}
        >
          <a
            href="https://www.instagram.com/aniket_photography2?utm_source=ig_web_button_share_sheet&igsh=MWprYXphcmkzemJ5ZQ=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLogoInstagram />
          </a>
        </motion.div>

        <motion.div
          className="nav-social-media-icon facebook"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{
            rotate: [0, -10, 10, -10, 10, 0],
            transition: { duration: 0.4 },
          }}
        >
          {/* Facebook icon functionality can go here */}
        </motion.div>
      </div>
    </section>
  );
};

export default Navbar;
