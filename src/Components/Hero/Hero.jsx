import React from "react";
import "./Hero.css";
import handIcon from "../../assets/hand_icon.png";
import arrowIcon from "../../assets/arrow.png";
import heroImgae from "../../assets/hero_image.png";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEWS ARRIVAL ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>New</p>
            <img src={handIcon} alt="" />
          </div>
          <p>collections</p>
          <p>for everyone</p>
        </div>

        <div className="hero-latest-btn">
          <div>Latest collection </div>
          <img src={arrowIcon} alt="" />
        </div>
      </div>

      <div className="hero-right">
        <img src={heroImgae} alt="" />
      </div>
    </div>
  );
};

export default Hero;
