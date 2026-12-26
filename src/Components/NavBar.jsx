import React, { useState, useEffect} from 'react'
import '../CSS/Navbar.css'

function NavBar() {

    const [show, handleShow] = useState(false);
    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 100) {
          handleShow(true);
        } else {
          handleShow(false);
        }
      };

      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);


    return (
        <div className={show? "navbarNormal navbarBlack" : "navbarNormal"}>
            <img id="logo" src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"/>

            <img id="avatar" src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
            alt="Avatar Logo"/>
        </div>
    )
}

export default NavBar
