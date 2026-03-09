import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import './style.scss'
import Navbar from "./components/navbar/Navbar";
import LeftBar from "./components/leftbar/LeftBar";
import RightBar from "./components/rightbar/RightBar";
import Home from "./pages/home/Home";
import Profile from "./pages/profile/Profile";
import { useContext, useEffect, useState } from "react";
import { AuthContext, AuthContextProvider } from "./context/authContext";

function App() {

  const { currentUser } = useContext(AuthContext);

  const Layout = (props) => {
    const [darkMode, setDarkMode] = useState(
      localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    }, [darkMode]);
    return (
      <div className={darkMode ? "theme-dark" : "theme-light"}>
        <Navbar toggleTheme={() => setDarkMode(!darkMode)} darkMode={darkMode} />
        <div style={{ display: "flex" }}>
          <LeftBar />
          <div style={{ flex: 6 }}>
            <Outlet />
          </div>
          <RightBar />
        </div>
      </div>
    )
  }

  const ProtectedRoute = ({ children }) => {
    if (!currentUser) {
      return <Navigate to="/login" />
    }
    return children
  }

  return (
    <div>
      <Routes>
        <Route element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>}>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:id" element={<Profile />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
