import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex space-x-2">
        <div className="w-5 h-5 bg-red-600 rounded-full animate-bounce"></div>
        <div className="w-5 h-5 bg-red-500 rounded-full animate-bounce delay-200"></div>
        <div className="w-5 h-5 bg-red-400 rounded-full animate-bounce delay-400"></div>
      </div>
    </div>
  );
};

export default Loader;
