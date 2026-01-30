
import React, { useState } from "react";
import "./App.css";

function App() {
  /* ================= TASK 21 & 22 ================= */
  const items = Array.from({ length: 25 }, (_, i) => `Item ${i + 1}`);
  const perPage = 5;
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / perPage);
  const paginatedItems = items.slice(
    (page - 1) * perPage,
    page * perPage
  );

  /* ================= TASK 23–25 ================= */
  const steps = ["Login", "Address", "Payment"];
  const [step, setStep] = useState(0);
  const [canProceed, setCanProceed] = useState(false);

  /* ================= TASK 26–30 ================= */
  const initialCart = [
    { id: 1, name: "Apple", price: 50, qty: 1 },
    { id: 2, name: "Banana", price: 20, qty: 2 },
  ];

  const [cart, setCart] = useState(initialCart);
  const [discount, setDiscount] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const total = discount ? subtotal * 0.9 : subtotal;

  const resetAll = () => {
    setPage(1);
    setStep(0);
    setCanProceed(false);
    setCart(initialCart);
    setDiscount(false);
  };

  return (
    <div className="container">
      {/* ================= TASK 21 & 22 ================= */}
      <section>
        <h2>Task 21 & 22: Pagination</h2>

        <ul>
          {paginatedItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </section>

      {/* ================= TASK 23–25 ================= */}
      <section>
        <h2>Task 23–25: Step Progress</h2>

        <div className="steps">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`step ${i <= step ? "active" : ""}`}
            >
              {s}
            </div>
          ))}
        </div>

        <label>
          <input
            type="checkbox"
            checked={canProceed}
            onChange={(e) => setCanProceed(e.target.checked)}
          />
          Condition Met
        </label>

        <div>
          <button
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            Previous
          </button>

          <button
            disabled={step === steps.length - 1 || !canProceed}
            onClick={() => setStep(step + 1)}
          >
            Next
          </button>
        </div>
      </section>

      {/* ================= TASK 26–30 ================= */}
      <section>
        <h2>Task 26–30: Cart Logic</h2>

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.name}</span>

            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) =>
                setCart(
                  cart.map((c) =>
                    c.id === item.id
                      ? { ...c, qty: Number(e.target.value) }
                      : c
                  )
                )
              }
            />

            <span>₹{item.price * item.qty}</span>

            <button
              onClick={() =>
                setCart(cart.filter((c) => c.id !== item.id))
              }
            >
              Remove
            </button>
          </div>
        ))}

        <p>Subtotal: ₹{subtotal}</p>

        <label>
          <input
            type="checkbox"
            checked={discount}
            onChange={(e) => setDiscount(e.target.checked)}
          />
          Apply 10% Discount
        </label>

        <h3>Total: ₹{total}</h3>

        <button onClick={resetAll}>Reset All (Task 30)</button>
      </section>
    </div>
  );
}

export default App;








// import React, { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   /* ================= TASK 11 ================= */
//   const [navOpen, setNavOpen] = useState(false);

//   /* ================= TASK 12 & 13 ================= */
//   const [focused, setFocused] = useState(false);

//   /* ================= TASK 14 & 15 ================= */
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const getStrength = () => {
//     if (password.length < 4) return "Weak";
//     if (password.length < 8) return "Medium";
//     return "Strong";
//   };

//   /* ================= TASK 16 & 17 ================= */
//   const allTags = ["React", "JavaScript", "CSS", "HTML"];
//   const [selectedTags, setSelectedTags] = useState([]);

//   const toggleTag = (tag) => {
//     setSelectedTags((prev) =>
//       prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
//     );
//   };

//   /* ================= TASK 18 ================= */
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, [search]);

//   /* ================= TASK 19 ================= */
//   const [sortOrder, setSortOrder] = useState("AZ");

//   /* ================= TASK 17–20 Combined Logic ================= */
//   const filteredList = allTags
//     .filter(
//       (tag) =>
//         (selectedTags.length === 0 || selectedTags.includes(tag)) &&
//         tag.toLowerCase().includes(debouncedSearch.toLowerCase())
//     )
//     .sort((a, b) =>
//       sortOrder === "AZ" ? a.localeCompare(b) : b.localeCompare(a)
//     );

//   return (
//     <div className="app">
//       {/* ================= TASK 11 ================= */}
//       <section className="task">
//         <h3>Task 11: Responsive Navbar Toggle</h3>
//         <button className="btn" onClick={() => setNavOpen(!navOpen)}>
//           ☰ Menu
//         </button>
//         {navOpen && (
//           <nav className="navbar">
//             <span>Home</span>
//             <span>About</span>
//             <span>Contact</span>
//           </nav>
//         )}
//       </section>

//       {/* ================= TASK 12 & 13 ================= */}
//       <section className="task">
//         <h3>Task 12: Highlight Input on Focus</h3>
//         <h4>Task 13: Show Helper Text on Focus</h4>
//         <input
//           className={focused ? "input-focus" : ""}
//           onFocus={() => setFocused(true)}
//           onBlur={() => setFocused(false)}
//           placeholder="Enter your name"
//         />
//         {focused && (
//           <p className="helper-text">Name must be at least 3 characters</p>
//         )}
//       </section>

//       {/* ================= TASK 14 & 15 ================= */}
//       <section className="task">
//         <h3>Task 14: Password Strength Indicator</h3>
//         <h4>Task 15: Toggle Password Visibility</h4>
//         <input
//           type={showPassword ? "text" : "password"}
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Enter password"
//         />
//         <button className="btn" onClick={() => setShowPassword(!showPassword)}>
//           {showPassword ? "Hide" : "Show"}
//         </button>
//         {password && <p>Strength: {getStrength()}</p>}
//       </section>

//       {/* ================= TASK 16 ================= */}
//       <section className="task">
//         <h3>Task 16: Multi-select Dropdown</h3>
//         {allTags.map((tag) => (
//           <label key={tag} className="tag">
//             <input
//               type="checkbox"
//               checked={selectedTags.includes(tag)}
//               onChange={() => toggleTag(tag)}
//             />
//             {tag}
//           </label>
//         ))}
//       </section>

//       {/* ================= TASK 17 ================= */}
//       <section className="task">
//         <h3>Task 17: Filter List Based on Selected Tags</h3>
//         <ul>
//           {filteredList.map((item) => (
//             <li key={item}>{item}</li>
//           ))}
//         </ul>
//       </section>

//       {/* ================= TASK 18 ================= */}
//       <section className="task">
//         <h3>Task 18: Search with Debounce</h3>
//         <input
//           placeholder="Search..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </section>

//       {/* ================= TASK 19 ================= */}
//       <section className="task">
//         <h3>Task 19: Sort List (A–Z / Z–A)</h3>
//         <button className="btn" onClick={() => setSortOrder("AZ")}>
//           A–Z
//         </button>
//         <button className="btn" onClick={() => setSortOrder("ZA")}>
//           Z–A
//         </button>
//       </section>

//       {/* ================= TASK 20 ================= */}
//       <section className="task">
//         <h3>Task 20: Total Count After Filtering</h3>
//         <p>Total Items: <b>{filteredList.length}</b></p>
//       </section>
//     </div>
//   );
// }

// export default App;




// import React, { useEffect, useRef, useState } from "react";
// import "./App.css";

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState("Home");
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const [openAccordion, setOpenAccordion] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [showBanner, setShowBanner] = useState(true);
//   const [scrolled, setScrolled] = useState(false);
//   const [showTop, setShowTop] = useState(false);

//   /* Task 3: Close dropdown on outside click */
//   useEffect(() => {
//     const handler = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   /* Task 6 & 7 */
//   useEffect(() => {
//     const escHandler = (e) => e.key === "Escape" && setModalOpen(false);
//     if (modalOpen) {
//       document.body.style.overflow = "hidden";
//       window.addEventListener("keydown", escHandler);
//     } else {
//       document.body.style.overflow = "auto";
//     }
//     return () => window.removeEventListener("keydown", escHandler);
//   }, [modalOpen]);

//   /* Task 8 */
//   useEffect(() => {
//     const timer = setTimeout(() => setShowBanner(false), 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   /* Task 9 & 10 */
//   useEffect(() => {
//     const onScroll = () => {
//       setScrolled(window.scrollY > 50);
//       setShowTop(window.scrollY > 200);
//     };
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <>
//       {/* ================= TASK 1 ================= */}
//       <section>
//         <h3>Task 1: Build a Toggleable Sidebar Layout</h3>
//         <button onClick={() => setSidebarOpen(!sidebarOpen)}>
//           Toggle Sidebar
//         </button>
//         <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
//           Sidebar Content
//         </aside>
//       </section>

//       {/* ================= TASK 2 ================= */}
//       <section>
//         <h3>Task 2: Highlight Active Menu Item</h3>
//         {["Home", "About", "Contact"].map((item) => (
//           <button
//             key={item}
//             className={activeMenu === item ? "active" : ""}
//             onClick={() => setActiveMenu(item)}
//           >
//             {item}
//           </button>
//         ))}
//       </section>

//       {/* ================= TASK 3 ================= */}
//       <section>
//         <h3>Task 3: Dropdown Close on Outside Click</h3>
//         <div ref={dropdownRef}>
//           <button onClick={() => setDropdownOpen(!dropdownOpen)}>
//             Open Dropdown
//           </button>
//           {dropdownOpen && <div className="dropdown">Dropdown Menu</div>}
//         </div>
//       </section>

//       {/* ================= TASK 4 ================= */}
//       <section>
//         <h3>Task 4: Tooltip on Hover</h3>
//         <span
//           className="tooltip-wrapper"
//           onMouseEnter={() => setShowTooltip(true)}
//           onMouseLeave={() => setShowTooltip(false)}
//         >
//           Hover Me
//           {showTooltip && <span className="tooltip">Tooltip Text</span>}
//         </span>
//       </section>

//       {/* ================= TASK 5 ================= */}
//       <section>
//         <h3>Task 5: Accordion (One Section at a Time)</h3>
//         {[1, 2, 3].map((i) => (
//           <div key={i}>
//             <h4 onClick={() => setOpenAccordion(openAccordion === i ? null : i)}>
//               Section {i}
//             </h4>
//             {openAccordion === i && <p>Accordion Content {i}</p>}
//           </div>
//         ))}
//       </section>

//       {/* ================= TASK 6 ================= */}
//       <section>
//         <h3>Task 6: Modal Close on ESC Key</h3>
//         <button onClick={() => setModalOpen(true)}>Open Modal</button>
//         {modalOpen && (
//           <div className="modal-overlay">
//             <div className="modal">
//               <p>Press ESC to close</p>
//               <button onClick={() => setModalOpen(false)}>Close</button>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* ================= TASK 7 ================= */}
//       <section>
//         <h3>Task 7: Disable Background Scroll When Modal Is Open</h3>
//         <p>(Scroll disabled automatically when modal opens)</p>
//       </section>

//       {/* ================= TASK 8 ================= */}
//       {showBanner && (
//         <section className="banner">
//           <h3>Task 8: Notification Banner (Auto Hide)</h3>
//         </section>
//       )}

//       {/* ================= TASK 9 ================= */}
//       <header className={`header ${scrolled ? "scrolled" : ""}`}>
//         <h3>Task 9: Sticky Header with Scroll Style</h3>
//       </header>

//       {/* ================= TASK 10 ================= */}
//       {showTop && (
//         <button className="top-btn" onClick={() => window.scrollTo(0, 0)}>
//           Task 10: Back to Top
//         </button>
//       )}

//       <div style={{ height: "1000px" }}></div>
//     </>
//   );
// }

// export default App;





// // import React, { useState } from "react";
// // import "./App.css";

// // function App() {
// //   /* ================= TASK 31–32: Modal ================= */
// //   const [openModal, setOpenModal] = useState(false);

// //   /* ================= TASK 33–34: Input with validation ================= */
// //   const [name, setName] = useState("");
// //   const [nameError, setNameError] = useState("");

// //   const validateName = (val) => {
// //     if (val.length < 3) return "Minimum 3 characters required";
// //     return "";
// //   };

// //   /* ================= TASK 35–36: Alert ================= */
// //   const [alertType, setAlertType] = useState("success");

// //   /* ================= TASK 37–40: Table ================= */
// //   const columns = ["ID", "Name", "Role"];
// //   const rows = [
// //     { id: 1, name: "Mani", role: "Developer" },
// //     { id: 2, name: "Anu", role: "Designer" },
// //   ];

// //   return (
// //     <div className="app">
// //       <h1>Tasks 31–40 Output</h1>

// //       {/* ================= TASK 31–32 ================= */}
// //       <section>
// //         <h2>Task 31 & 32: Reusable Modal</h2>
// //         <button onClick={() => setOpenModal(true)}>Open Modal</button>

// //         {openModal && (
// //           <div className="modal-overlay">
// //             <div className="modal">
// //               <h3>Dynamic Modal Title</h3>
// //               <p>This content is passed dynamically as children.</p>
// //               <button onClick={() => setOpenModal(false)}>Close</button>
// //             </div>
// //           </div>
// //         )}
// //       </section>

// //       {/* ================= TASK 33–34 ================= */}
// //       <section>
// //         <h2>Task 33 & 34: Reusable Input with Validation</h2>
// //         <label>Name:</label>
// //         <input
// //           value={name}
// //           onChange={(e) => setName(e.target.value)}
// //           onBlur={() => setNameError(validateName(name))}
// //           placeholder="Enter name"
// //         />
// //         {nameError && <p className="error">{nameError}</p>}
// //       </section>

// //       {/* ================= TASK 35–36 ================= */}
// //       <section>
// //         <h2>Task 35 & 36: Reusable Alert</h2>

// //         <label>Select Alert Type: </label>
// //         <select onChange={(e) => setAlertType(e.target.value)}>
// //           <option value="success">Success</option>
// //           <option value="error">Error</option>
// //           <option value="warning">Warning</option>
// //         </select>

// //         <div className={`alert ${alertType}`}>
// //           This is a {alertType} alert message
// //         </div>
// //       </section>

// //       {/* ================= TASK 37–40 ================= */}
// //       <section>
// //         <h2>Task 37–40: Reusable Table</h2>

// //         {rows.length === 0 ? (
// //           <p>No data available</p>
// //         ) : (
// //           <table>
// //             <thead>
// //               <tr>
// //                 {columns.map((col) => (
// //                   <th key={col}>{col}</th>
// //                 ))}
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {rows.map((row) => (
// //                 <tr key={row.id}>
// //                   <td>{row.id}</td>
// //                   <td>{row.name}</td>
// //                   <td>{row.role}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         )}
// //       </section>
// //     </div>
// //   );
// // }

// // export default App;


// import React, { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   /* ================= TASK 41–42: Form with dependent fields & validation ================= */
//   const [formData, setFormData] = useState({ category: "", subCategory: "" });
//   const [isFormValid, setIsFormValid] = useState(false);

//   const subCategories = {
//     Fruits: ["Apple", "Banana", "Orange"],
//     Vehicles: ["Car", "Bike", "Bus"],
//   };

//   useEffect(() => {
//     setIsFormValid(formData.category && formData.subCategory);
//   }, [formData]);

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//       ...(name === "category" ? { subCategory: "" } : {}),
//     }));
//   };

//   /* ================= TASK 43–44: Confirm & Undo Delete ================= */
//   const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);
//   const [deletedItem, setDeletedItem] = useState(null);

//   const handleDelete = (index) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       setDeletedItem(items[index]);
//       setItems(items.filter((_, i) => i !== index));
//     }
//   };

//   const handleUndo = () => {
//     if (deletedItem) {
//       setItems((prev) => [...prev, deletedItem]);
//       setDeletedItem(null);
//     }
//   };

//   /* ================= TASK 45–46: Live Preview & Sync Inputs ================= */
//   const [text, setText] = useState("");
//   const [syncInput1, setSyncInput1] = useState("");
//   const [syncInput2, setSyncInput2] = useState("");

//   useEffect(() => {
//     setSyncInput2(syncInput1);
//   }, [syncInput1]);

//   /* ================= TASK 47–48: Persist UI state ================= */
//   const [persistedValue, setPersistedValue] = useState(() => {
//     return localStorage.getItem("persistedValue") || "";
//   });

//   useEffect(() => {
//     localStorage.setItem("persistedValue", persistedValue);
//   }, [persistedValue]);

//   /* ================= TASK 49–50: Simulate API delay & show loader ================= */
//   const [loading, setLoading] = useState(false);
//   const [apiData, setApiData] = useState(null);

//   const fetchApi = () => {
//     setLoading(true);
//     setApiData(null);
//     setTimeout(() => {
//       setApiData("API call completed successfully!");
//       setLoading(false);
//     }, 2000);
//   };

//   return (
//     <div className="app">
//       <h1>Tasks 41–50 Output</h1>

//       {/* ================= TASK 41–42 ================= */}
//       <section>
//         <h2>Task 41 & 42: Form with dependent fields & validation</h2>
//         <label>Category:</label>
//         <select name="category" value={formData.category} onChange={handleFormChange}>
//           <option value="">Select Category</option>
//           {Object.keys(subCategories).map((cat) => (
//             <option key={cat} value={cat}>{cat}</option>
//           ))}
//         </select>

//         <label>Sub Category:</label>
//         <select
//           name="subCategory"
//           value={formData.subCategory}
//           onChange={handleFormChange}
//           disabled={!formData.category}
//         >
//           <option value="">Select Sub Category</option>
//           {formData.category &&
//             subCategories[formData.category].map((sub) => (
//               <option key={sub} value={sub}>{sub}</option>
//             ))}
//         </select>

//         <button disabled={!isFormValid}>Submit</button>
//       </section>

//       {/* ================= TASK 43–44 ================= */}
//       <section>
//         <h2>Task 43 & 44: Confirm & Undo Delete</h2>
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>
//               {item}{" "}
//               <button onClick={() => handleDelete(index)}>Delete</button>
//             </li>
//           ))}
//         </ul>
//         {deletedItem && (
//           <button onClick={handleUndo}>Undo Delete</button>
//         )}
//       </section>

//       {/* ================= TASK 45–46 ================= */}
//       <section>
//         <h2>Task 45 & 46: Live Preview & Sync Inputs</h2>
//         <label>Type Something:</label>
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Live preview..."
//         />
//         <p>Live Preview: {text}</p>

//         <label>Sync Input 1:</label>
//         <input
//           value={syncInput1}
//           onChange={(e) => setSyncInput1(e.target.value)}
//         />
//         <label>Sync Input 2 (updates automatically):</label>
//         <input value={syncInput2} readOnly />
//       </section>

//       {/* ================= TASK 47–48 ================= */}
//       <section>
//         <h2>Task 47 & 48: Persist UI state in localStorage</h2>
//         <input
//           placeholder="Enter value to persist"
//           value={persistedValue}
//           onChange={(e) => setPersistedValue(e.target.value)}
//         />
//         <p>Persisted Value: {persistedValue}</p>
//       </section>

//       {/* ================= TASK 49–50 ================= */}
//       <section>
//         <h2>Task 49 & 50: Simulate API call & Loader</h2>
//         <button onClick={fetchApi}>Fetch Data</button>
//         {loading && <p>Loading...</p>}
//         {apiData && <p>{apiData}</p>}
//       </section>
//     </div>
//   );
// }

// export default App;
