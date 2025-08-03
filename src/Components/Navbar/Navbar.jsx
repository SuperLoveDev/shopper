import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import cartIcon from "../../assets/cart_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext);

  const navList = [
    { name: "shop", path: "/" },
    { name: "men", path: "/mens" },
    { name: "women", path: "/womens" },
    { name: "kids", path: "/kids" },
  ];
  const [menu, setMenu] = useState("shop");

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>

      <ul className="nav-menu">
        {navList.map((list, index) => {
          return (
            <li onClick={() => setMenu(list.name)} key={index}>
              <Link
                style={{ textDecoration: "none", color: "black" }}
                to={list.path}
              >
                {list.name}
              </Link>
              {menu === list.name ? <hr /> : <></>}
            </li>
          );
        })}
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/cart">
          <img src={cartIcon} alt="cartIcon" />
        </Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
