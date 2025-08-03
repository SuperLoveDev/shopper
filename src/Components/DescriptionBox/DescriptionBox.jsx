import React from "react";
import "./DescriptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Review (122)</div>
      </div>

      <div className="descriptionbox-description">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut quia
          recusandae ducimus dolor numquam rem similique quibusdam molestiae,
          ullam distinctio eius repellat in illo minus, atque aliquid quae
          explicabo velit.
        </p>
        <p>
          E-commerce websites typically display products or services along with
          detailed descriptions, images, prices, and any available
          varationss(e.g... sizes, colors). Each product usually has its own
          dedicated page with relevant information
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
