import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EmailVerification() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  // ✅ Basic email validation
  const isValidEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // ✅ Handle Submit
  const handleSubmit = () => {
    const trimmedEmail = email.trim();

    if (!isValidEmail(trimmedEmail)) {
      alert('❌ Please enter a valid email address.');
      return;
    }

    // ✅ Alert then navigate
    alert('✅ Email verified successfully!');
    navigate('/abhaid-verification', {
      state: { email: trimmedEmail } // Optional: send email to next page
    });
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto mt-10 max-h-90">
      <h1 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
        <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 4v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m18-4H6a2 2 0 00-2 2v4"></path>
        </svg>
        Email Verification
      </h1>
      <p className="text-gray-700 mb-6">
        Please provide your email address for account notifications and recovery.
      </p>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>
      <button
        type="button"
        className="w-full bg-purple-600 text-white py-3 rounded-md hover:bg-purple-700 transition-colors duration-300"
        onClick={handleSubmit}
      >
        Verify Email
      </button>
    </div>
  );
}

export default EmailVerification;
