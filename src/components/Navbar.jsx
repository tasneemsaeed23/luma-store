import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav>
      <div className="logo">LUMA</div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/cart">Cart</NavLink>

        <NavLink to="/wishlist">Wishlist</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
