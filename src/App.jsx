import React from 'react';
import AppBar from './Components/landingpage/AppBar'
import './App.css'
import  Home  from './Components/landingpage/Home';
import Card from './Components/landingpage/Card'
import Footer from './Components/landingpage/Footer'


const App = () => {
  return (
    <div  className="app-container">
      <div className='Appbar'>
      <AppBar />
      <Home />
      <Card/>
      <Footer/>
      
      </div>
    </div>
  );
};

export default App;