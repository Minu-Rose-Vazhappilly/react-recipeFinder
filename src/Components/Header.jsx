import React from 'react'


const categoryImages = {
  Chicken: "https://igav3-metcdn-com.global.ssl.fastly.net/content/uploads/sites/2/2016/10/17020758/iga-recipe-roast-chicken-header.jpg",
  Pork: "https://d1bjorv296jxfn.cloudfront.net/s3fs-public/styles/recipes_header_image/public/1507-Italian-Cheese-Stuffed-Pork-Chops.jpg?itok=QF-5fCiT",
  Breakfast: "https://usa.fage/sites/usa.fage/files/recipes/hero/Fage_Egg_Chickpeas_Recipe_Headers_1200x500.jpg",
  Dessert: "https://usa.fage/sites/usa.fage/files/recipes/hero/Recipe_Headers_Fage_Jan19_Total_Plain_Dessert_Hero_0445-min.jpg",
};
function Header({ category }) {
    
    let headerImage = "https://maplelanes.com/rvc/wp-content/uploads/sites/2/2018/05/food-and-bevarge-header.jpg"; // default

  if (category) {
    if (category.toLowerCase().includes("chicken")) {
      headerImage = "https://igav3-metcdn-com.global.ssl.fastly.net/content/uploads/sites/2/2016/10/17020758/iga-recipe-roast-chicken-header.jpg";
    } else if (category.toLowerCase().includes("pork")) {
      headerImage = "https://d1bjorv296jxfn.cloudfront.net/s3fs-public/styles/recipes_header_image/public/1507-Italian-Cheese-Stuffed-Pork-Chops.jpg?itok=QF-5fCiT";
    } else if (category.toLowerCase().includes("dessert")) {
      headerImage = "https://usa.fage/sites/usa.fage/files/recipes/hero/Recipe_Headers_Fage_Jan19_Total_Plain_Dessert_Hero_0445-min.jpg";
    } else if (category.toLowerCase().includes("breakfast")) {
      headerImage = "https://usa.fage/sites/usa.fage/files/recipes/hero/Fage_Egg_Chickpeas_Recipe_Headers_1200x500.jpg";
    } else if (category.toLowerCase().includes("lamb")) {
      headerImage = "https://www.unileverfoodsolutions.eg/dam/global-ufs/mcos/meps/arabia/calcmenu/recipes/EG-recipes/In-Development/braised-lamb-shank/main-header.jpg";
    }else if (category.toLowerCase().includes("pasta")) {
      headerImage = "https://d1bjorv296jxfn.cloudfront.net/s3fs-public/styles/recipes_header_image/public/recipe-images/sargento/Cheesy-Shrimp-Scallop-Pasta.jpg?itok=EjTud_Xw";
    }else if (category.toLowerCase().includes("seafood")) {
      headerImage = "https://tse3.mm.bing.net/th/id/OIP.ir2OueaXBetbC8Vq7MWUXwHaCO?pid=Api&P=0&h=180";
    }else if (category.toLowerCase().includes("starter")) {
      headerImage = "https://usa.fage/sites/usa.fage/files/recipes/hero/Fage_Recipe_Headers_Aug21_Total_Plain_Tomato_Soup_1968_1200x500.jpg";
    }else if (category.toLowerCase().includes("vegan")) {
      headerImage = "https://reesespecialtyfoods.com/wp-content/uploads/2019/04/VeganHeartsArtichokeDip_B_RecipeHeaders_Reese_190419_0.jpg";
    }else if (category.toLowerCase().includes("vegetarian")) {
      headerImage = "https://uk.fage/sites/uk.fage/files/recipes/hero/Fage_Recipe_Headers_1200x500_0008_Fage_Jan21_Plain_Savory_C_Hero_2916.jpg";
    }else if (category.toLowerCase().includes("goat")) {
      headerImage = "https://i.ytimg.com/vi/W5Wcd3oeEyY/maxresdefault.jpg";
    }else if (category.toLowerCase().includes("side")) {
      headerImage = "https://ordermeal.blob.core.windows.net/omc/media/restaurant/headers/3827b90d-e56f-4f65-ab95-5a30c400bef9.jpg";
    }
  }
  return (
    <div style={{width:"100%"}}><img src={headerImage} alt={category} style={{ width: "100%", height: "200px", objectFit: "cover" }}/></div>
  )
}

export default Header