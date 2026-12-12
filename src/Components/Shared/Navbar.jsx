import React from "react";
import logo from "../public/logo.png";
import { Link } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{
                        font-family: "Geist", sans-serif;
                    }
                `}
            </style>
            <nav className="bg-white px-6 md:px-16 lg:px-24 xl:px-32 py-4 flex items-center justify-between relative">
                <div className="flex items-center gap-20">
                    <Link to="/">
                       <img src={logo} alt="Logo"  className="w-20 h-15 object-cover rounded-full"/>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                      <Link to="/" className="text-sm text-zinc-500 hover:text-zinc-800">Home</Link>
                        <Link to="/about" className="text-sm text-zinc-500 hover:text-zinc-800">About</Link>
                        <Link to="/products" className="text-sm text-zinc-500 hover:text-zinc-800">Products</Link>
                        <Link to="/contact" className="text-sm text-zinc-500 hover:text-zinc-800">Contact-Us</Link>
                    </div>
                </div>

                <button className="hidden md:flex items-center gap-2.5 bg-linear-to-r from-amber-950 to-amber-500 text-amber-50 hover:text-amber-200 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer border-0">
                   Sign Up
                    <span className="size-7 rounded-full bg-white flex items-center justify-center">
                        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                </button>

            </nav>
        </>
    )
}


export default Navbar;
