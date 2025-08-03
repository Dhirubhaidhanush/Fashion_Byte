import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import HeroSection from './Components/HeroSection/HeroSection';
import { Outlet } from 'react-router-dom';

const App = () => {
  return (
  <>
   <div>
     <Header/>
     <Outlet/>
     <Footer/>
   </div>
  </>
  )
}

export default App;
