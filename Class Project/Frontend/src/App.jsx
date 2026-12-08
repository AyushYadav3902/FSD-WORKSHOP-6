import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./component/login.jsx";
import Signup from "./component/signup.jsx";
import Dashboard from "./component/Dashboard.jsx";

function App() {
  return (
    <Routes>
      {/* Login route */}
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      {/* Signup route */}
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard route */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* If route doesn't exist */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;