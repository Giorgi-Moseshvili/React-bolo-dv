import React from 'react';

const Sidebar = () => {
  return (
    <nav className="sidebar">
      <div className="logo-container">
        <svg width="32" height="26" xmlns="http://www.w3.org/2000/svg">
          <path d="m26 3.33-2.333-2.333-2.334 2.333-2.333-2.333-2.333 2.333-2.334-2.333-2.333 2.333-2.333-2.333L7.333 3.33 5 1 1 5v16a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V1l-5 2.33ZM18.333 19h-11v-3h11v3Zm7-6h-18v-3h18v3Z" fill="#FC4747"/>
        </svg>
      </div>

      <div className="nav-links">
        <button className="nav-btn">
          <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M8 20H3a1 1 0 0 1-1-1V9a1 1 0 0 1 .4-.8l7-5.25a1 1 0 0 1 1.2 0l7 5.25a1 1 0 0 1 .4.8v10a1 1 0 0 1-1 1h-5v-6H8v6Z" fill="#5A698F"/></svg>
        </button>
        <button className="nav-btn">
          <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M18 0H2A2 2 0 0 0 0 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-1.8 14H3.8v-2h12.4v2Zm0-4H3.8V8h12.4v2Zm0-4H3.8V4h12.4v2Z" fill="#5A698F"/></svg>
        </button>
        <button className="nav-btn active">
          <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M20 2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2Zm-2 12H2V2h16v12Zm-9-1h2v-2H9v2Zm-4 0h2v-2H5v2Zm8 0h2v-2h-2v2Z" fill="#FFF"/></svg>
        </button>
        <button className="nav-btn">
          <svg width="17" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M15 0H2C.9 0 0 .9 0 2v18l8.5-5 8.5 5V2c0-1.1-.9-2-2-2Zm0 16.5-6.5-3.82-6.5 3.82V2h13v14.5Z" fill="#5A698F"/></svg>
        </button>
      </div>

      <div className="avatar-container">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNupSKjnCIs8Z8mbmI3Nm1Huhj_wEEm-BQo522KiZjAg&s=10" alt="Avatar" className="avatar-img" />
      </div>
    </nav>
  );
};

export default Sidebar;