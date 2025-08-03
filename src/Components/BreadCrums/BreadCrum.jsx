import React from "react";
import "./BreadCrum.css";
import arrowIcon from "../../assets/breadcrum_arrow.png";

const BreadCrum = (props) => {
  const { product } = props;

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="breadcrum">
      HOME <img src={arrowIcon} alt="" /> SHOP <img src={arrowIcon} alt="" />
      {product.category} <img src={arrowIcon} alt="" /> {product.name}
    </div>
  );
};

export default BreadCrum;
