import React from "react";
import { useSelector } from "react-redux";
import { Link, Outlet } from "react-router-dom";

function Navbar() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  return (
    <div>
      {/* Navbar */}
      <nav className="d-flex justify-content-between align-items-center px-4 py-2 bg-dark text-white shadow">
        <h2 className="m-0">MyShop</h2>

        <ul className="d-flex gap-4 list-unstyled m-0">
          <li>
            <Link className="text-white text-decoration-none" to="/gadgets">
              Gadgets
            </Link>
          </li>
          <li>
            <Link className="text-white text-decoration-none" to="/todos">
              Todos
            </Link>
          </li>
          <li>
            <Link className="text-white text-decoration-none" to="/products">
              Products
            </Link>
          </li>
          <li>
            <Link className="text-white text-decoration-none" to="/cart">
              Cart 🛒 ({totalQuantity})
            </Link>
          </li>
        </ul>
      </nav>
      {/* Page Content */}
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}

export default Navbar;
