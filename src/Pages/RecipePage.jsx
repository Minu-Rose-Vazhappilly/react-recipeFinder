import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { useParams } from 'react-router-dom';
import { AiFillLike } from "react-icons/ai";
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Bookmarks from './Bookmarks';
import { Link } from 'react-router-dom';
import LandingPage from './LandingPage';


function RecipePage() {
  const [bookmarked, setBookmarked] = useState(false);
  const { idMeal } = useParams();
  const [recipe, setRecipe] = useState(null);
    const [liked, setLiked] = useState(false);
  const [count,setCount] = useState(0)
    useEffect(()=>{
        setTimeout(()=>{
            setCount(count)
        },1000)
    },[])

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`)
      .then(res => res.json())
      .then(results => {
        if (results.meals && results.meals.length > 0) {
          setRecipe(results.meals[0]); // ✅ pick first recipe
        }
      });
  }, [idMeal]);

  if (!recipe) {
    return <h2 className="text-center mt-5">Loading recipe...</h2>; // ✅ avoids null crash
  }

  const handleBookmark = () => {
    // Get existing bookmarks (or empty array if none)
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    // Check if recipe already bookmarked
    const exists = bookmarks.find((item) => item.idMeal === recipe.idMeal);

    if (!exists) {
      // Add new recipe
      bookmarks.push(recipe);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      setBookmarked(true);
    } else {
      alert("Already bookmarked!");
    }
  };


  return (
    <>
                <Header category={recipe.strCategory} />  
                <div className="p-4" style={{  }}>
                  
                    <h1>{recipe.strMeal} <Link to='/bookmarks'><button className='ms-3 btn btn-primary'>View Bookmarks</button></Link><Link to='/'><button className="ms-3 mt-1 mt-md-0 btn btn-primary">Go to home Page</button></Link></h1>
                    <hr />
                    <p>Source:<a href={recipe.strYoutube}>{recipe.strYoutube}</a></p><br />
                    <p className='fs-3'><button onClick = {()=>{setCount(count+1); setLiked(true);}} disabled={liked} style={{
      background: "none",
      border: "none",
      cursor: liked ? "not-allowed" : "pointer"
    }} ><AiFillLike color={liked ? "blue" : "black"} /></button>{count}<button onClick={handleBookmark}>
        <i className={`fa-solid fa-bookmark ${bookmarked ? "text-warning" : ""}`}></i>
      </button></p>
                    <hr />
                    <div className='container-fluid'>
                        <div className='row'>
                          <div className='col-md-8 col-12'>
                            <img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: "300px", borderRadius: "8px" }} />
                            <h2 className="mt-3">Directions</h2>
                            <p style={{textAlign:"justify"}}>{recipe.strInstructions}</p>
                          </div>
                          <div className='col-md-4 col-12'>
                            <h2>Ingredients</h2>
                            <p>{recipe.strIngredient1}  {recipe.strMeasure1}</p>
                            <p>{recipe.strIngredient2}  {recipe.strMeasure2}</p>
                            <p>{recipe.strIngredient3}  {recipe.strMeasure3}</p>
                            <p>{recipe.strIngredient4}  {recipe.strMeasure4}</p>
                            <p>{recipe.strIngredient5}  {recipe.strMeasure5}</p>
                            <p>{recipe.strIngredient6}  {recipe.strMeasure6}</p>
                            <p>{recipe.strIngredient7}  {recipe.strMeasure7}</p>
                            <p>{recipe.strIngredient8}  {recipe.strMeasure8}</p>
                            <p>{recipe.strIngredient9}  {recipe.strMeasure9}</p>
                            <p>{recipe.strIngredient10}  {recipe.strMeasure10}</p>
                            <p>{recipe.strIngredient11}  {recipe.strMeasure11}</p>
                            <p>{recipe.strIngredient12}  {recipe.strMeasure12}</p>
                            <p>{recipe.strIngredient13}  {recipe.strMeasure13}</p>
                            <p>{recipe.strIngredient14}  {recipe.strMeasure14}</p>
                            <p>{recipe.strIngredient15}  {recipe.strMeasure15}</p>
                            <p>{recipe.strIngredient16}  {recipe.strMeasure16}</p>
                            <p>{recipe.strIngredient17}  {recipe.strMeasure17}</p>
                            <p>{recipe.strIngredient18}  {recipe.strMeasure18}</p>
                            <p>{recipe.strIngredient19}  {recipe.strMeasure19}</p>
                            <p>{recipe.strIngredient20}  {recipe.strMeasure20}</p>
                          </div>
                        </div>
                    </div>
                  
                </div>
           
    </>
  );
}

export default RecipePage;
