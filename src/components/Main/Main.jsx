import React from "react";
import { Routes, Route, Navigate } from 'react-router-dom'
import SearchContainer from './SearchContainer'


const Main = () => {
  return <main>
    <Routes>
      <Route path="/" element={<SearchContainer />} />

    </Routes> 
  </main>;
};

export default Main;
