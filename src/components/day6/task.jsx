import React, { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  /* 1. Toggle Sidebar */
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* 2. Active Menu */
  const [activeMenu, setActiveMenu] = useState("Home");

  /* 3. Dropdown */
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  /* 4. Tooltip */
  const [showTooltip, setShowTooltip] = useState(false);

  /* 5. Accordion */
  const [openAccordion, setOpenAccordion] = useState(null);

  /* 6. Modal */
  const [modalOpen, setModalOpen] = useState(false);

  /* 8. Notification */
  const [showBanner, setShowBanner] = useState(true);

  /* 9 & 10. Scroll Effects */
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* Modal ESC + Disable Scroll */
  useEffect(() => {
    const escHandler = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    if (modalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", escHandler);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => window.removeEventListener("keydown", escHandler);
  }, [modalOpen]);

  /* Notification auto hide */
  useEffect(() => {
    const timer = setTimeout(() => setShowBanner(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  /* Scroll effects */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 8. Notification */}
      {showBanner && <div className="banner">Welcome Notification</div>}

      {/* 9. Sticky Header */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰ Sidebar
        </button>
      </header>

      {/* 1. Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {["Home", "About", "Contact"].map((item) => (
          <p
            key={item}
            className={activeMenu === item ? "active" : ""}
            onClick={() => setActiveMenu(item)}
          >
            {item}
          </p>
        ))}
      </aside>

      <main className="content">
        {/* 3. Dropdown */}
        <div ref={dropdownRef}>
          <button onClick={() => setDropdownOpen(!dropdownOpen)}>
            Dropdown
          </button>
          {dropdownOpen && <div className="dropdown">Menu Item</div>}
        </div>

        {/* 4. Tooltip */}
        <div
          className="tooltip-wrapper"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          Hover Me
          {showTooltip && <span className="tooltip">Tooltip Text</span>}
        </div>

        {/* 5. Accordion */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="accordion">
            <h3 onClick={() => setOpenAccordion(openAccordion === i ? null : i)}>
              Section {i}
            </h3>
            {openAccordion === i && <p>Content for section {i}</p>}
          </div>
        ))}

        {/* 6. Modal */}
        <button onClick={() => setModalOpen(true)}>Open Modal</button>
        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal">
              <p>Press ESC to close</p>
              <button onClick={() => setModalOpen(false)}>Close</button>
            </div>
          </div>
        )}

        {/* Dummy content */}
        <div style={{ height: "1000px" }}></div>
      </main>

      {/* 10. Back to Top */}
      {showTop && (
        <button className="top-btn" onClick={() => window.scrollTo(0, 0)}>
          ↑ Top
        </button>
      )}
    </>
  );
}

export default App;
