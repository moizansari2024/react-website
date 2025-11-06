
import { Route, Routes, Navigate } from "react-router-dom"
import Signin from "./Components/Views/Signin/Signin"
import Signup from "./Components/Views/Signup/Signup"
import Layout from "./Components/Views/Dashbord/Layout/Layout"
import Home from "./Components/Views/Dashbord/Pages/Home"
import Profile from "./Components/Views/Dashbord/Pages/Profile"
import Settings from "./Components/Views/Dashbord/Pages/Settings"
import ProtectedRoutes from "./Components/ProtectesRoutes/ProtectedRoutes"

function App() {

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Dashboard Routes */}
        <Route
          path="/layout/*"
          element={
            <ProtectedRoutes>
              <Layout />
            </ProtectedRoutes>
          }
        >
          <Route index element={<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<h1 className="text-center mt-10">404 Not Found</h1>} />
      </Routes>
    </>
  )
}

export default App
