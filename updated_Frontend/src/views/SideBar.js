import React, { useState } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const Sidebar = ({ setActivePage, activePage }) => {
  const [openMenu, setOpenMenu] = useState({
    masters: true,
    config: true,
  });

  const [searchTerm, setSearchTerm] = useState("");

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleLogout = () => {
    window.location.href = "/"; // same as navigate('/')
  };

  const handleResetPage = () => {
    setActivePage("home");
  };

  const menuItems = {
    Masters: [
      { label: "User", key: "UserCreate" },
      { label: "Entities", key: "Entities" },
      { label: "OutputTables", key: "OutputTables" },
      { label: "Visualize Tables", key: "VisualizeTables" },
    ],
    Config: [{ label: "Run Configuration", key: "UserInput" }],
  };

  const filteredMenuItems = Object.entries(menuItems).reduce(
    (acc, [section, items]) => {
      const filtered = items.filter((item) =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filtered.length > 0) acc[section] = filtered;
      return acc;
    },
    {}
  );

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-gray-800 text-white shadow-md">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo / Title */}
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={handleResetPage}
        >
          <div className="bg-yellow-500 text-black font-bold px-2 py-1 rounded">
            EY
          </div>
          <div>
            <h1 className="font-bold text-lg">Rule Engine</h1>
            <p className="text-xs text-gray-400">Data Processing Platform</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 mx-6 max-w-md">
          <input
            type="text"
            placeholder="Search modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-1 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none"
          />
        </div>

        {/* Menu */}
        <div className="flex items-center space-x-6">
          {/* Masters */}
          {filteredMenuItems.Masters && (
            <div className="relative group">
              <button
                onClick={() => toggleMenu("masters")}
                className="flex items-center space-x-2 hover:text-yellow-400"
              >
                <span>Masters</span>
                {openMenu.masters ? <FaChevronDown /> : <FaChevronRight />}
              </button>
              {openMenu.masters && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-gray-700 rounded shadow-lg py-2 z-50">
                  {filteredMenuItems.Masters.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setActivePage(item.key)}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-600 ${
                        activePage === item.key ? "bg-gray-600" : ""
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Config */}
          {filteredMenuItems.Config && (
            <div className="relative group">
              <button
                onClick={() => toggleMenu("config")}
                className="flex items-center space-x-2 hover:text-yellow-400"
              >
                <span>Config</span>
                {openMenu.config ? <FaChevronDown /> : <FaChevronRight />}
              </button>
              {openMenu.config && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-gray-700 rounded shadow-lg py-2 z-50">
                  {filteredMenuItems.Config.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setActivePage(item.key)}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-600 ${
                        activePage === item.key ? "bg-gray-600" : ""
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="hover:text-red-400 flex items-center"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
