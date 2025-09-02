import React from "react";

type InputProps = {
  label: string;
  name: string;
} & React.ComponentProps<"input">;

const Input = ({ label, name, ...props }: InputProps) => {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        {...props}
        className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
};

export default Input;
