import React from "react";
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <span className="logo-mark">◆</span>
          <span className="logo-text">FOLIO</span>
        </div>
        <nav className="header-nav">
          <a href="#projects" className="nav-link">Work</a>
          <a href="#add-project" className="nav-link">Add Project</a>
          <a href="#about" className="nav-link">About</a>
        </nav>
      </div>
    </header>
  );
}
export default Header;
