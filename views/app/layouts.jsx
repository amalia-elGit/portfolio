import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page";
import BuatCV from "../pages/BuatCV";
import Header from "../partials/header";
import Footer from "../partials/footer";

export default function Layouts() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white text-gray-800">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buat-cv" element={<BuatCV />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}