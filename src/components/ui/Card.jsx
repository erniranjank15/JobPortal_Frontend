import React from "react";

export const Card = ({
  children,
  className = "",
  padding = "p-6",
  hover = false,
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-200 transition-all duration-200 ${
        hover ? "hover:shadow-md hover:border-gray-300" : ""
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

Card.Header = ({ children, className = "" }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

Card.Title = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

Card.Body = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

Card.Footer = ({ children, className = "" }) => (
  <div className={`mt-4 pt-4 border-t border-gray-100 flex gap-3 ${className}`}>
    {children}
  </div>
);

export default Card;
