import React from "react";
import './Offers.css'
function offers(){
    return(
        <div className="offers">
            <div className="offers-one">
                <p>Limited time Offers</p>
                <p>Good food deserves a great<br/>deal!</p>
                <h3>Enjoy 20%OFF on your Food order</h3>
                <div className="coupen">
                    Use code:FIRST20 
                </div>
            </div>
            <div className="circle">
                <h2>20%</h2>
                <p>OFF</p>

            </div>
        </div>
    )
}
export default offers