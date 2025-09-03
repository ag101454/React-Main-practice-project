// components/Input.jsx
import { forwardRef } from "react";

const Input = forwardRef(function Input({ label, textarea, ...props }, ref) {
  const baseClasses = "mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-colors duration-300";
  const textareaClasses = `${baseClasses} resize-none`;
  const inputClasses = `${baseClasses}`;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {textarea ? (
        <textarea 
          ref={ref} 
          className={textareaClasses}
          rows={4}
          {...props} 
        />
      ) : (
        <input 
          ref={ref} 
          className={inputClasses}
          {...props} 
        />
      )}
    </div>
  );
});

export default Input;