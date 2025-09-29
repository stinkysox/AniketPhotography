import React from "react";
import TimerComponent from "./components/TimerComponent/TimerComponent";
import Navbar from "./components/Navbar/Navbar";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home/Home";
// import Formsection from "./components/FormSection/FormSection";

const App = () => {
  return (
    <>
      <Navbar />
      <TimerComponent />
      {/*
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Formsection />} />
        <Route path="/timer" element={<Timer24H />} />
      </Routes>
      */}
    </>
  );
};

export default App;
