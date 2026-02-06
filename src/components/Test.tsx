import React from "react";

export interface TestProps {
  /** Array of header texts to display */
  headers?: string[];
  /** Custom className for the container */
  className?: string;
}

/**
 * Test component displays a list of headers in a vertical layout.
 * Uses bold, extra-large typography with tight tracking.
 */
const Test: React.FC<TestProps> = ({
  headers = ["Header 1", "Header 1", "Header 1"],
  className = "",
}) => {
  return (
    <div className={className}>
      {headers.map((header, index) => (
        <h1
          key={index}
          className="text-4xl font-extrabold tracking-tight h-[40px] text-black"
        >
          {header}
        </h1>
      ))}
    </div>
  );
};

export default Test;
