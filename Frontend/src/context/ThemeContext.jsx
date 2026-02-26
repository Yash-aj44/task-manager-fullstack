import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return (

    <ThemeContext.Provider value={{ dark, toggleTheme }}>

      <div className={dark ? "dark" : "light"}>

        {children}

      </div>

    </ThemeContext.Provider>

  );

}