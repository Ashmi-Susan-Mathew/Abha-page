import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

const AadhaarDetails = () => {
  const [aadhaar, setAadhaar] = useState({ part1: "", part2: "", part3: "" });
  const navigate = useNavigate(); // ✅ Must be here

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Allow only digits and max 4 characters
    if (/^\d{0,4}$/.test(value)) {
      setAadhaar((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullAadhaar = aadhaar.part1 + aadhaar.part2 + aadhaar.part3;
    
    if (fullAadhaar.length === 12) {
      alert(`✅ OTP successfully sent to: ${fullAadhaar}`);
      navigate('/email-verification');
    } else {
      alert("❌ Please enter a valid 12-digit Aadhaar number.");
    }
  };

  return (
    <div className="bg-white p-7 rounded-lg shadow-md max-w-800 ml-40 mt-25 max-h-60">
      <h2 className="text-2xl font-semibold mb-4">Enter Aadhaar Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4">
          {['part1', 'part2', 'part3'].map((part, index) => (
            <input
              key={part}
              name={part}
              value={aadhaar[part]}
              onChange={handleChange}
              className="border border-gray-300 rounded w-25 text-center bg-gray-50"
              type="text"
              maxLength="4"
              inputMode="numeric"
              placeholder="0000"
            />
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-1">Enter your 12-digit Aadhaar number</p>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 w-full"
        >
          Send OTP
        </button>
      </form>
    </div>
  );
};

export default AadhaarDetails;
