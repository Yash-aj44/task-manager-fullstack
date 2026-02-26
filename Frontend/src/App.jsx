import React, { useState } from "react";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {

  const [token, setToken] = useState(null);

  if (!token) {

    return (

      <div className="center">

        <Register />

        <Login setToken={setToken} />

      </div>

    );

  }

  return <Dashboard token={token} />;

}

export default App;