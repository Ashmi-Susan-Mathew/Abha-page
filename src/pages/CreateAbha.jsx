import React from "react";
import OptionCard from "../components/OptionCard";
import { Link } from "react-router-dom"; 
// Add this import
import { useNavigate } from 'react-router-dom';
const CreateAbha = () => (
  
  <div className="flex-1 p-8 bg-white">
    <h1 className="text-2xl font-bold mb-6">Create ABHA ID</h1>
    <p className="mb-8 text-gray-600">Choose your preferred method to create your ABHA ID</p>

    <div className="flex gap-6 mb-6">
      <Link to="/aadhaar-details" className="hover:scale-105 transition-transform duration-200">
        <OptionCard
          title="Aadhaar Card"
          description="Use your 12-digit Aadhaar number to create ABHA ID quickly and securely"
          type="recommended"
        />
      </Link>

      <OptionCard
        title="Driving License"
        description="Use your driving license details as an alternative method for ABHA ID creation"
        type="alternative"
      />
    </div>

    <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-700 p-4 rounded">
      <p className="text-sm">
        <strong>Secure & Private:</strong> Your personal information is encrypted and stored securely as per ABDM privacy guidelines.
      </p>
    </div>
  </div>
);

export default CreateAbha;
