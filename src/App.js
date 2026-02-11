import { useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.scss';
import Home from "./components/Home/Home";
import Header from "./components/Header/Header";
import Login from "./components/Login/Login";
import Messages from "./components/Msgs/Messages/Messages";
import Calendar from "./components/Calender/Calendar";
import Profile from "./components/Profile/Profile";
import CalendarIcon from "./components/Calender/CalendarIcon";
import ChatFloating from './components/Msgs/ChatFloating/ChatFloating';


function App() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);


  const scrollToSection = (section) => {
    if (section === "home" && heroRef.current) {
      heroRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (section === "about" && aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (section === "contact" && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Router>

      <Header onNavClick={scrollToSection} />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              heroRef={heroRef}
              aboutRef={aboutRef}
              contactRef={contactRef}
              onNavClick={scrollToSection}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/profile" element={<Profile />} />

      </Routes>
      <ChatFloating />
      <CalendarIcon />
    </Router>
  );
}

export default App;
