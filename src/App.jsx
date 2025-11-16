import { Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import NavBar from "./components/NavBar";
import FloatingButton from "./components/FloatingButton";
import AddReportModal from "./components/AddReportModal";

import Home from "./pages/Home";
import Reports from "./pages/Reports";
import MapPage from "./pages/MapPage";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Joshua Parungao",
      email: "joshua@example.com",
      password: "1234",
      phone: "+63 912 345 6789",
      avatar: "https://i.pravatar.cc/150?img=12",
      reports: [],
    },
  ]);

  const [currentUser, setCurrentUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddReportClick = () => setIsModalOpen(true);

  const handleSaveReport = (newReport) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === currentUser.id
          ? { ...u, reports: [...u.reports, { id: u.reports.length + 1, ...newReport }] }
          : u
      )
    );
    setCurrentUser(prev => ({ ...prev, reports: [...prev.reports, { id: prev.reports.length + 1, ...newReport }] }));
    setIsModalOpen(false);
  };

  const handleLogin = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleSignup = (name, email, password, phone) => {
    if (users.find(u => u.email === email)) return false;
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      phone,
      avatar: `https://i.pravatar.cc/150?img=${users.length + 10}`,
      reports: [],
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  if (!currentUser) {
    return (
      <AnimatePresence exitBeforeEnter>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onSignup={handleSignup} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AnimatePresence>
    );
  }

  return (
    <div style={{ fontFamily: "Inter, Arial", background: "#f5f6fa", minHeight: "100vh" }}>
      <NavBar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      <div style={{ padding: "20px" }}>
        <AnimatePresence exitBeforeEnter>
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/reports" element={<PageWrapper><Reports reports={currentUser.reports} /></PageWrapper>} />
            <Route path="/map" element={<PageWrapper><MapPage reports={currentUser.reports} /></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><Profile user={currentUser} /></PageWrapper>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AnimatePresence>
      </div>

      <FloatingButton onClick={handleAddReportClick} />
      {isModalOpen && <AddReportModal onClose={() => setIsModalOpen(false)} onSave={handleSaveReport} />}
    </div>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default App;
