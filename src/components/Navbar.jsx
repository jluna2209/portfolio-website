import { Link } from 'react-router-dom';

export function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
            <button>My Portfolio</button>
            </Link>
            <ul className="navbar-links">
                <li><Link to="/projects">
                <button>My Projects</button>
                </Link></li>
                <li><Link to="/contact">
                <button>Contact</button>
                </Link></li>
            </ul>
        </nav>
    );
}
export default Navbar;