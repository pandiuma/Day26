import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{ padding: "10px", background: "#222" }}>
            <Link to="/" style={{ color: "#fff", marginRight: 10 }}>Home</Link>
            <Link to="/ssr/blog" style={{ color: "#fff", marginRight: 10 }}>SSR Blog</Link>
            <Link to="/products" style={{ color: "#fff", marginRight: 10 }}>SSG Products</Link>
            <Link to="/compare/ssr" style={{ color: "#fff", marginRight: 10 }}>Compare SSR</Link>
            <Link to="/compare/ssg" style={{ color: "#fff" }}>Compare SSG</Link>
        </nav>
    );
}

export default Navbar;