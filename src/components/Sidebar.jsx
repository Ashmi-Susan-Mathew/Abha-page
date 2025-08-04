import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => (
  <div className="w-64 h-screen bg-gray-100 p-4">
    <h2 className="text-lg font-semibold mb-6">ABDM</h2>
    <ul className="space-y-4 text-gray-700">
      <li>
        <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : ""}>
          Milestone 1<br /><span className="text-sm">Create ABHA ID</span>
        </NavLink>
      </li>
      <li>
        <NavLink to="/records" className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : ""}>
          Milestone 2<br /><span className="text-sm">Health Records</span>
        </NavLink>
      </li>
      <li>
        <NavLink to="/analytics" className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : ""}>
          Milestone 3<br /><span className="text-sm">Analytics</span>
        </NavLink>
      </li>
    </ul>
  </div>
);

export default Sidebar;
