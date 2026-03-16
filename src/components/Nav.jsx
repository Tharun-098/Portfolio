import { useState } from "react";

const Nav = () => {
  const[open,setOpen]=useState(false);
  return (
    <div className="desktop">
      <nav>
        <a href="#" className="logo">
          Tharun<em>.</em>dev
        </a>
        <ul className={`${open ? "nav-links active" :"links "}`}>
          <li onClick={()=>setOpen(false)}>
            <a href="#about">About</a>
          </li>
          <li onClick={()=>setOpen(false)}>
            <a href="#experience">Experience</a>
          </li>
          <li onClick={()=>setOpen(false)}>
            <a href="#projects">Projects</a>
          </li>
          <li onClick={()=>setOpen(false)}>
            <a href="#skills">Skills</a>
          </li>
          <li onClick={()=>setOpen(false)}>
            <a href="#contact" className="nav-btn">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </div>
  );
};

export default Nav;
