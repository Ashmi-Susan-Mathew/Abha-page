import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const AbhaIdVerification = () => {
  const location = useLocation();
  const passedEmail = location.state?.email || '';
  const [email, setEmail] = useState(passedEmail);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedAbha, setSelectedAbha] = useState('');
  const [customAbha, setCustomAbha] = useState('');

  const generateSuggestions = (email) => {
    const username = email.split('@')[0] || '';
    const base = username.replace(/[^a-zA-Z0-9.]/g, '').toLowerCase();

    return [
      `${base}.${new Date().getFullYear()}@abha`,
      `${base}90@abha`,
      `${base.slice(0, 1)}.${base.slice(1)}${Math.floor(Math.random() * 10000)}@abha`,
    ];
  };

  useEffect(() => {
    if (passedEmail && passedEmail.includes('@')) {
      const newSuggestions = generateSuggestions(passedEmail);
      setSuggestions(newSuggestions);
      setSelectedAbha(newSuggestions[0]);
    }
  }, [passedEmail]);

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
        <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 4v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m18-4H6a2 2 0 00-2 2v4"></path>
        </svg>
        ABHA ID Suggestion
      </h1>
      <p className="text-gray-700 mb-6">
        We've generated suggested ABHA IDs based on your email. Choose one or create your own.
      </p>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
        <input
          type="email"
          id="email"
          value={email}
          readOnly
          className="w-full p-3 bg-gray-100 border border-gray-300 rounded-md text-gray-500"
        />
      </div>

      {suggestions.length > 0 && (
        <div className="mb-4">
          {suggestions.map((abha, index) => (
            <label key={index} className="flex items-center border p-3 mb-2 rounded-md cursor-pointer hover:border-purple-400 transition">
              <input
                type="radio"
                name="abha"
                value={abha}
                checked={selectedAbha === abha}
                onChange={() => {
                  setSelectedAbha(abha);
                  setCustomAbha('');
                }}
                className="mr-3 accent-purple-600"
              />
              <span className="text-gray-800">{abha}</span>
            </label>
          ))}

          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700 mb-1">Or create your own ABHA ID</p>
            <div className="flex">
              <input
                type="text"
                placeholder="Enter custom address"
                value={customAbha}
                onChange={(e) => {
                  setCustomAbha(e.target.value);
                  setSelectedAbha('');
                }}
                className="w-full p-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <span className="bg-gray-100 px-4 flex items-center rounded-r-md border border-l-0 border-gray-300 text-gray-600">@abha</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-purple-600 text-white py-3 rounded-md hover:bg-purple-700 transition-colors duration-300"
        onClick={() => {
          const finalAbha = customAbha ? `${customAbha}@abha` : selectedAbha;
          alert(`✅ ABHA ID Selected: ${finalAbha}`);
        }}
      >
        Submit ABHA ID
      </button>
    </div>
  );
};

export default AbhaIdVerification;

