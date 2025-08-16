import React, { createContext, useContext, useState } from "react";

// 1️⃣ Create the Context
const MyContext = createContext();

// 2️⃣ Create the Provider Component
export const MyProvider = ({ children }) => {
  const [state, setState] = useState("Hello from Context!");
  const [name, setname] = useState("Runway Overview")
  const [name1, setname1] = useState("Sample scenario")

  // You can store multiple values in this object
  const value = {
    state,
    setState,
    name, setname,
    name1, setname1
  };

  return (
    <MyContext.Provider value={value}>
      {children}
    </MyContext.Provider>
  );
};

// 3️⃣ Create a custom hook for easy access
export const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error("useMyContext must be used inside MyProvider");
  }
  return context;
};
