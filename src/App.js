import logo from './logo.svg';
import './App.css';
import React from "react";
import Navbar from './Navbar'
import Banner from "./Banner";
import Category from './Category';
import Foodcourt from './Foodcourt';
import Offers from './Offers';
import Footer from './Footer';


function App() {
  return (
     <>
        <Navbar/>
        <Banner/>
        <Category/>
        <Foodcourt/>
        <Offers/>
        <Footer/>
        </>
  );
}

export default App;
