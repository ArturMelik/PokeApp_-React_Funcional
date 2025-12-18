import React from "react";
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar';

const Header = () => {
    const navigate = useNavigate();

  return <header>
    <h1>PokeAppi</h1>
    <Navbar />
  </header>;
};

export default Header;
