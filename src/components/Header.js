import React, { useState } from 'react';
import Card from "./Cards.js";
import data from "./data.js"

export default function Header() {
    const [showComponent, setShowComponent] = useState(false);
    const handleClick = () => {
        setShowComponent(!showComponent);
      };

    const cards = data.map(item => {
        return(
        <Card
            key={item.id}
            {...item}
            />
        )
    })

    return (
    <div> 
    <div id="bg"></div>
    <div id="wrap">
        <header id="head">
            <div className="inner">
                <div className="leftHead">
                    <p className="readA">WWW.JMEDIALAB.COM&copy;JML-INC.</p>
                    <p className="readB">WEB + APP + SOFTWARE / FRONT AND BACKEND PROGRAMMING</p>
                </div>
                <div className="rightHead">
                    
                    <ul className="sns">
                        <li><a href="#" target="_blank" className="tw">Twitter</a></li>
                        <li><a href="#" target="_blank" className="fb">Facebook</a></li>
                        <li><a href="#" target="_blank" className="tb">Tumblr</a></li>
                    </ul>
                </div>
            </div>
        </header>
        
       
      {showComponent && cards}
    </div>
</div>

  );
}