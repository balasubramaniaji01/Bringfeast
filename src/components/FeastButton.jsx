
import React from 'react'

export const FeastButton = ({ type = "primary", text, onClick }) => {
  const base = "px-6 py-2 font-semibold rounded shadow-lg transition-all duration-300 ease-in-out";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 hover:scale-105 text-white focus:ring-2 focus:ring-blue-400",
    success: "bg-green-600 hover:bg-green-500 hover:scale-105 text-white focus:ring-2 focus:ring-green-400",
    error: "bg-red-600 hover:bg-red-500 hover:scale-105 text-white focus:ring-2 focus:ring-red-400",
  };
  return (
    <button className={`${base} ${variants[type]}`} onClick={onClick}>
      {text}
    </button>
  )
}
