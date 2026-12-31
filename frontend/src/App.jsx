import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToHash from "./components/ScrollToHash";
import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Signup from "./pages/public/Signup";
import About from "./pages/public/About";
import Programs from "./pages/public/Programs";
import CampusLifePage from "./pages/public/CampusLifePage";
import ProgramDetails from "./pages/public/ProgramDetails";
import InfoPage from "./pages/public/InfoPage";
import Contact from "./pages/public/Contact";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageApplications from "./pages/admin/ManageApplications";
import ManageCourses from "./pages/admin/ManageCourses";
import ManageUsers from "./pages/admin/ManageUsers";
import { portalRoutes } from "./portalRoutes";
import ProtectedRoute from "./components/ProtectedRoute";

import BackendTest from "./pages/public/Backendtest";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/campus-life" element={<CampusLifePage />} />
          <Route path="/programs/:id" element={<ProgramDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/backend-test" element={<BackendTest />} />
{["apply", "funding", "undergraduate", "graduate", "transfer", "privacy", "accessibility"].map((p) => (
  <Route key={p} path={`/${p}`} element={<InfoPage key={p} page={p} />} />
))}
<Route element={<ProtectedRoute role="admin" />}>
<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="applications" element={<ManageApplications />} />
  <Route path="courses" element={<ManageCourses />} />
  <Route path="users" element={<ManageUsers />} />
</Route>
</Route>
  {portalRoutes}
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
