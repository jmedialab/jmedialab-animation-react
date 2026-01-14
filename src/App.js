import Canvas from "./components/Canvas.js";
import React, { StrictMode } from "react";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import Hero from "./components/Hero.js";
import Card from "./components/Cards.js";
import "./css/styles.css";
import "./css/center.css";
import './css/style.css';
import "./css/scene.css";
import data from "./components/data.js"


export default function App() {

    return (
        <div style={{ position: 'relative' }}>
          <Canvas />
          
          <div className="hometext" style={{ position: 'absolute', top: 0, left: 0 }}>
            <Header />
            <div>
            </div>
          </div>
        </div>        
        
      );
      
}


