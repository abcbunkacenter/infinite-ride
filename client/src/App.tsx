import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AirPassageRoom from "./features/air-passage/components/AirPassageRoom";

function Home() {
  return <div style={{ padding: 40 }}>Infinite Ride Home</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/air-passage" element={<AirPassageRoom />} />
      </Routes>
    </BrowserRouter>
  );
}
