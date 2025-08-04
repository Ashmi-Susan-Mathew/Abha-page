import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import CreateAbha from "./pages/CreateAbha";
import HealthRecords from "./pages/HealthRecords";
import Analytics from "./pages/Analytics";
import AadhaarDetails from "./pages/AadhaarDetails";
import EmailVerification from "./pages/EmailVerification"; // Import the EmailVerification component 
import AbhaIdVerification from "./pages/Abhaid"; // Import Abhaid component if needed
const App = () => (
  <Router>
    <div className="flex font-sans">
      <Sidebar />
      <Routes>
        <Route path="/" element={<CreateAbha />} />
        <Route path="/records" element={<HealthRecords />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/aadhaar-details" element={<AadhaarDetails />} />
        <Route path="/email-verification" element={<EmailVerification />} /> {/* Add route for EmailVerification */}

        <Route path="/abhaid-verification" element={<AbhaIdVerification />} /> {/* Add route for Abhaid if needed */}
      </Routes>
    </div>
  </Router>
);

export default App;
