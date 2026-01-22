import React from "react";
import HomPage from "./pages/HomPage.jsx";
import { Route, Routes } from "react-router-dom";
import CollectionPage from "./pages/CollectionPage.jsx";
import Navbar from "./components/Navbar.jsx";

  import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className=" min-h-screen w-full text-white bg-gray-950">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomPage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
   <ToastContainer />
    </div>
  );
};

export default App;
