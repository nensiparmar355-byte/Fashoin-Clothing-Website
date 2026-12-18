import { TiZoom } from "react-icons/ti";
import { FaRegUser } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header-section">
            <div className="header-container">
                <h1>Vesta</h1><span className="dot">.</span>
                <nav className="navbar">
                    <ul>
                        <li><Link to="/homepage">Home</Link></li>
                        <li><Link to="/NewinPage">New In</Link></li>
                        <li><Link to="/Womenpage">Women/men</Link></li>
                        <li><Link to="/Accessories">Accessories</Link></li>
                        <li><Link to="/Lookbook">Lookbook</Link></li>
                        <li><Link to="/Sale">Sale</Link></li>
                    </ul>
                </nav>
                <div className="nav-icon">
                    <TiZoom />
                    <FaRegUser />
                    <HiOutlineShoppingBag />
                </div>
              <button className="btn-registration">  <Link to="/Registrationpage">Registration/login</Link></button>
            </div>
        </header>
    );
}

export default Header;
