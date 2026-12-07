import React from "react";
import './Navbar.css'
// import ReactDom  from "react-dom/client";
function nav(){
    return(
        <nav className="navbar">
            <h2>FullStack Foodie <span>Hub</span></h2>
            <ul>
               <li>Home</li>
                <li>Menu</li>
                <li>Offers</li>
                <li>About</li>
            </ul>
            <button>Login</button>
        </nav>
    )
}
export default nav