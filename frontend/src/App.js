import React from "react";
import { Routes, Route } from "react-router-dom";

import SearchResults from "./pages/SearchResults";
import HeritageSiteDetail from "./pages/HeritageSiteDetail";
import Navigation from "./components/Navigation";


function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<SearchResults />} />
      
        <Route path="/site/:id" element={<HeritageSiteDetail />} />
      
      </Routes>
    </div>
  );
}

export default App;
