// Bookmarks.js
import React, { useEffect, useState } from "react";
import LandingPage from "./LandingPage";
import { Link } from "react-router-dom";

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    // Load saved bookmarks
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  return (
    <div>
      <h2>My Bookmarked Recipes <Link to='/'><button className="ms-3 btn btn-primary">Go to home Page</button></Link></h2>
      {bookmarks.length === 0 ? (
        <p>No bookmarks yet!</p>
      ) : (
        bookmarks.map((item) => (
          <div className="ms-4" key={item.idMeal}>
            <h4>{item.strMeal}</h4>
            <img src={item.strMealThumb} alt={item.strMeal} width="300" />
            <h2>Ingredients</h2>
                            <p>{item.strIngredient1}  {item.strMeasure1}</p>
                            <p>{item.strIngredient2}  {item.strMeasure2}</p>
                            <p>{item.strIngredient3}  {item.strMeasure3}</p>
                            <p>{item.strIngredient4}  {item.strMeasure4}</p>
                            <p>{item.strIngredient5}  {item.strMeasure5}</p>
                            <p>{item.strIngredient6}  {item.strMeasure6}</p>
                            <p>{item.strIngredient7}  {item.strMeasure7}</p>
                            <p>{item.strIngredient8}  {item.strMeasure8}</p>
                            <p>{item.strIngredient9}  {item.strMeasure9}</p>
                            <p>{item.strIngredient10}  {item.strMeasure10}</p>
                            <p>{item.strIngredient11}  {item.strMeasure11}</p>
                            <p>{item.strIngredient12}  {item.strMeasure12}</p>
                            <p>{item.strIngredient13}  {item.strMeasure13}</p>
                            <p>{item.strIngredient14}  {item.strMeasure14}</p>
                            <p>{item.strIngredient15}  {item.strMeasure15}</p>
                            <p>{item.strIngredient16}  {item.strMeasure16}</p>
                            <p>{item.strIngredient17}  {item.strMeasure17}</p>
                            <p>{item.strIngredient18}  {item.strMeasure18}</p>
                            <p>{item.strIngredient19}  {item.strMeasure19}</p>
                            <p>{item.strIngredient20}  {item.strMeasure20}</p>
                            <h2 className="mt-3">Directions</h2>
                            <p style={{textAlign:"justify"}}>{item.strInstructions}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Bookmarks;
