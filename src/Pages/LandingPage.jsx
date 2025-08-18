import React from 'react'
import { FaSearch } from "react-icons/fa";
import { useState } from 'react'
import useFetch from '../useFetch';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { useNavigate } from "react-router-dom";
import Imgchef from "../assets/bg-removed-chef1.png";
import Bookmarks from './Bookmarks';



function LandingPage() {
    const navigate = useNavigate();
    const [category, setCategory] = useState("");
    const [recipedata, setRecipe] = useFetch(null)
    console.log(recipedata);

    const handleRandomRecipe = async () => {
    try {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
      const data = await res.json();
      if (data.meals && data.meals.length > 0) {
        const randomMeal = data.meals[0];
        navigate(`/recipe/${randomMeal.idMeal}`); // ✅ redirect to RecipePage
      }
    } catch (error) {
      console.error("Error fetching random recipe:", error);
    }
  };

    return (
        <>
            <Header />
            <div style={{ overflowX: "hidden" }} >
                <div className='mt-3 mb-1 p-4' style={{ fontFamily: "Dancing Script", fontSize: "40px", fontWeight: "bold" }}>Find the Perfect Recipe for Every Craving. <Link to='/bookmarks'><button className='ms-3 btn btn-primary'>View Bookmarks</button></Link></div>
                
                <div className='d-flex justify-content-center align-items-center' style={{ height: "50px", position: "relative", display: "inline-block" }}>
                    <input type="text" className='form-control w-75  border rounded-pill pe-5 mt-3' placeholder='Search by category' value={category} onChange={(event) => setCategory(event.target.value)} style={{ height: "50px" }} />
                    <button onClick={() => setRecipe(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)} className='mt-2 btn btn-primary' style={{ height: "40px", width: "40px", borderRadius: "50%", position: "absolute", right: "calc(13% + 5px)", top: "50%", transform: "translateY(-50%)" }}> <FaSearch /></button>
                </div>
                <div className='d-flex justify-content-center align-items-center mt-4'>
                    <button className="btn btn-primary" onClick={handleRandomRecipe}>
                        Search random recipe
                    </button>
                </div>
                <div style={{ width: "100vw" }} className='d-flex justify-content-center p-5'>



                    <div className="container-fluid">
                        <div className="row">
                            {/* Categories Sidebar */}
                            <div
                                className="col-md-4 col-12 border black rounded p-4 mb-3"
                                style={{
                                    backgroundColor: "rgba(255, 252, 248, 0.95)",
                                    height: "100%", // full height of row
                                }}
                            >
                                <h6>Search by</h6>
                                <h5>➡️Categories</h5>
                                <ul>
                                    <li>Chicken</li>
                                    <li>Beef</li>
                                    <li>Lamb</li>
                                    <li>Pork</li>
                                    <li>SeaFood</li>
                                    <li>Side</li>
                                    <li>Starter</li>
                                    <li>Vegan</li>
                                    <li>Vegetarian</li>
                                    <li>Breakfast</li>
                                    <li>Goat</li>
                                    <li>Pasta</li>
                                    <li>Dessert</li>
                                </ul>
                            </div>

                            {/* Recipe Cards */}
                            <div className="col-md-8 col-12" style={{ position: "relative" }}>
                               
                                <div className="row d-flex justify-content-center" style={{ position: "relative", zIndex: 1 }}>
                                     <img src={Imgchef} alt="Chef" className='mt-md-2' style={{ width: "500px", height: "auto",zIndex: 0,position: "absolute" }} />
                                    {recipedata?.meals?.length > 0 &&
                                        recipedata.meals.map((item) => (
                                            <div className="col-lg-6 col-sm-6 mb-4" key={item.idMeal}>
                                                <div className="card h-100 border border-primary border-5">
                                                    <img
                                                        src={item.strMealThumb}
                                                        className="card-img-top"
                                                        alt={item.strMeal}
                                                    />
                                                    <div className="card-body">
                                                        <h5 className="card-title">{item.strMeal}</h5>
                                                        <p className="card-text">
                                                            A delicious {item.strMeal} recipe you can try at home.
                                                        </p>
                                                        <Link to={`/recipe/${item.idMeal}`}>
                                                            <button className="btn btn-primary">View Recipe</button>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </div>



                </div>
            </div>
        </>
    )
}

export default LandingPage