import React, { useContext } from "react";

import { ThemeContext } from "../context/ThemeContext";

export default function Sidebar() {

  const { toggleTheme } = useContext(ThemeContext);

  return (

    <div className="sidebar">

      <h2>⚡ TaskPro</h2>

      <button onClick={toggleTheme}>

        Toggle Theme

      </button>

    </div>

  );

}