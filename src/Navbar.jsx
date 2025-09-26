import "./Navbar.css";
function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="logo">
          <a href="https://www.apple.com/in/">
            <img src="/logo.png" alt="Apple Logo" width="28" height="28" />
          </a>
        </div>
        <div className="list">
          <li>Store</li>
          <li>Mac</li>
          <li>iPad</li>
          <li>iPhone</li>
          <li>Watch</li>
          <li>Airpods</li>
          <li>TV & Homes</li>
          <li>Entertainment</li>
          <li>Accessories</li>
          <li>Support</li>
        </div>
        <li className="search">
          <img
            src="/magnifying-glass.png"
            alt="search"
            width="30"
            height="30"
          />
        </li>
        <li className="search">
          <img src="/shopping-bag.png" alt="cart" width="30" height="30" />
        </li>
      </div>
    </>
  );
}

export default Navbar;
