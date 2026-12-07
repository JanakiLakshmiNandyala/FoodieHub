
import React from "react";
import "./Category.css";

function Category() {
    return (
        <div className="heading">
            <div className="explore">
                    <h1>Explore</h1>
                    <h2>
                        Browse by category
                    </h2>
                    <p>
                    Something delicious for every craving
                    </p>
            </div>

            <div className="category-container">

                <div className="pizza">
                    <span>🍕</span>
                    <h3>Pizza</h3>
                </div>

                <div className="burger">
                    <span>🍔</span>
                    <h3>Burger</h3>
                </div>

                <div className="noodles">
                    <span>🍜</span>
                    <h3>Noodles</h3>
                </div>

                <div className="cakes">
                    <span>🎂</span>
                    <h3>Cakes</h3>
                </div>

            </div>
        </div>
    );
}

export default Category;
