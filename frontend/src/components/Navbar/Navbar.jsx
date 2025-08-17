import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
    
    const [isOpen, setIsOpen] = useState(false)

    const style = {
        height: isOpen? "18rem" : "1.5rem"
    }

    const handleToggle = () => {
        setIsOpen(prev => (!prev))
    }

    return ( 
        <nav className="navbar" style={style}>
            <div id="menu" onClick={handleToggle} >Menu</div>
            <Link className="link" to="/" >Home</Link>
            <Link className="link" to="/users" >Users</Link>
            <Link className="link" to="/about" >About</Link>
            <Link className="link" to="/contact" >Contact</Link>
            <Link className="link" to="/signup" >Signup</Link>
        </nav>
     );
}

export default Navbar;