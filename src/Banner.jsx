
import React from "react";
import "./Banner.css";
function Banner() {
    return (
        <div className="banner">
            <div className="banner-content">
                <p className="small-heading">
                    GOOD FOOD, GOOD MOOD
                </p>
                <h1>
                    Delicious food,<br />
                    delivered to your<br />
                    door!
                </h1>
                <p className="banner-description">
                    Discover your favourite meals from the
                    best restaurants around you.
                </p>

                <div className="search">
                    <input
                        type="text"
                        placeholder="Search your favourite food..."
                    />
                    <button>Search</button>
                </div>

            </div>

            <div className="Banner-image">
                <img
                    src="https://plus.unsplash.com/premium_photo-1673580742890-4af144293960?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Delicious food"
                />
            </div>

        </div>
    );
}

export default Banner;
