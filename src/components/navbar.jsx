import { useState, useEffect } from 'react';
import { Menu, X } from "lucide-react";
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSmall, setIsSmall] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1000) {
                setIsSmall(true);
            } else {
                setIsSmall(false);
            }

        }

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }
        , []);

    return (
        <nav className="fixed navbar w-full py-6 px-10 flex items-center justify-between">
            <div className="title text-xl font-bold">
                <h1>Portfolio</h1>
            </div>
            {!isSmall ? (<ul className="menu flex items-center gap-10 text-xl font-semibold fixedz">
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#connect">Connect</a></li>
            </ul>): (<button
                      className="text-white"
                      onClick={() => setIsOpen(!isOpen)}
                    >
                      {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>)}
                
            {isSmall && isOpen && (
        <ul className="absolute top-16 left-0 w-full flex flex-col items-center gap-6 py-6 text-lg font-semibold text-white">
          <li><a href="">About</a></li>
          <li><a href="">Skills</a></li>
          <li><a href="">Connect</a></li>
        </ul>
      )}

        </nav>
    )
}

export default Navbar
