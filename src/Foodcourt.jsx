import React from "react";
import './Foodcourt.css'
function foodcourt(){
    return(
        <div className="food">
            <div className="favourite">
                <h1>CUSTOMER FAVOURITES</h1>
                <h2>Popular Dishes🍕🍕</h2>
                <p>Fresh pickles loved by every one</p>
            </div>
            <div>
            <div className="cards">
                <div className="pizaa">
                    <img src="https://images.unsplash.com/photo-1769458313988-2cd932ab2777?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="pizaa" />
                    <h1>pizaa</h1>
                    <p>classic cheeze & tomoto</p>
                    <div className="rating">
                       <h3>rating:⭐4.5</h3>
                        <p>25-30min</p>
                    </div>
                </div>
                 <div className="pizaa">
                    <img src="https://images.unsplash.com/photo-1634818468789-79f7af26f77c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
                    <h1>Burger</h1>
                    <p>classic burger </p>
                    <div className="rating">
                        <h3>rating:⭐4.1</h3>
                        <p>15-30min</p>
                    </div>
                </div>
                <div className="pizaa">
                    <img src="https://images.unsplash.com/photo-1716550781939-beb7d7247aae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="burger" />
                    <h1>Biryani</h1>
                    <p>classic burger </p>
                    <div className="rating">
                        <h3>rating:⭐4.5</h3>
                        <p>10-20min</p>
                    </div>
                </div>
                <div className="pizaa">
                    <img src="https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="burger" />
                    <h1>Cakes</h1>
                    <p>cakes </p>
                    <div className="rating">
                        <h3>rating:⭐4.0</h3>
                        <p>11-30min</p>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}
export default foodcourt