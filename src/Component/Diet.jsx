import { useState } from "react";

function Diet() {
  const [form, setForm] = useState({
    gender: "male",
    age: "",
    weight: "",
    height: "",
  });

  const [calories, setCalories] = useState(null);
  const [meals, setMeals] = useState([]);
  const [nutrients, setNutrients] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const calculateCalories = () => {
    const { gender, age, weight, height } = form;
    if (!age || !weight || !height || !gender) {
      alert("Please fill in all fields");
      return null;
    }
    let bmr = gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
    return Math.round(bmr);
  };

  const fetchMealPlan = async () => {
    const calculatedCalories = calculateCalories();
    if (!calculatedCalories) return;
    setCalories(calculatedCalories);
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.spoonacular.com/mealplanner/generate?timeFrame=day&targetCalories=${calculatedCalories}&apiKey=3d8b9208bcb0461d9e58081832781587`
      );
      const data = await response.json();
      setMeals(data.meals || []);
      setNutrients(data.nutrients);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch meal plan. Check API key or network.");
    } finally {
      setLoading(false);
    }
  };

  const mealLabels = ["Breakfast", "Lunch", "Dinner"];

  return (
    <div className="min-h-screen w-full md:w-[78%] bg-gradient-to-br from-blue-50 to-teal-50 p-4 sm:p-6 md:p-10 ml-0 md:ml-89 flex flex-col items-center space-y-6 sm:mt-24 ">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 animate-pulse mb-6 text-center">
        Full Day Meal Planner
      </h1>

      {/* User Input Form */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 items-center justify-center w-full max-w-md sm:max-w-full">
        <select name="gender" value={form.gender} onChange={handleChange} className="p-2 rounded text-black w-full sm:w-40">
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input type="number" name="age" placeholder="Age (years)" value={form.age} onChange={handleChange} className="p-2 rounded text-black w-full sm:w-40" />
        <input type="number" name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} className="p-2 rounded text-black w-full sm:w-40" />
        <input type="number" name="height" placeholder="Height (cm)" value={form.height} onChange={handleChange} className="p-2 rounded text-black w-full sm:w-40" />
        <button onClick={fetchMealPlan} className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg font-semibold w-full sm:w-auto shadow-md hover:shadow-lg transition transform hover:scale-105">
          {loading ? "Generating..." : "Generate Meal Plan"}
        </button>
      </div>

      {/* Nutrition Summary */}
      {nutrients && (
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center w-full">
          {calories && (
            <div className="bg-green-500 text-white text-lg p-4 flex flex-col items-center justify-center rounded-lg w-full sm:w-40 h-22 sm:p-2 shadow-md">
              <h2 className="font-semibold text-md p-1">Your Daily Calories</h2>
              <p className="mb-1">{calories} kcal/day</p>
            </div>
          )}
          <div className="bg-white rounded-lg shadow-lg p-3 flex flex-col sm:flex-row gap-2 w-full sm:w-auto flex-wrap justify-center">
            {["calories","protein","fat","carbohydrates"].map((nutrient, idx) => (
              <p key={idx} className="border p-2 rounded w-full sm:w-32 text-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 font-semibold">
                {nutrient.charAt(0).toUpperCase()+nutrient.slice(1)}:<br/>
                <span className="font-bold">{nutrient==="calories"?nutrients.calories:nutrients[nutrient]+(nutrient!=="calories"?"g":"")}</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Meals */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-5xl">
        {meals.map((meal, index) => (
          <div key={meal.id} className="bg-blue-700 text-white rounded-lg p-4 flex flex-col items-center shadow-lg transform hover:scale-105 transition duration-300">
            <h2 className="font-semibold text-lg mb-2 text-center">{mealLabels[index] || `Meal ${index + 1}`}</h2>
            <p className="font-medium text-center mb-2">{meal.title}</p>
            <img src={`https://spoonacular.com/recipeImages/${meal.image}`} alt={meal.title} className="w-full h-32 sm:h-40 object-cover rounded mb-2 shadow-md" />
            <p className="mb-2">Ready in {meal.readyInMinutes} mins</p>
            <a href={meal.sourceUrl} target="_blank" rel="noreferrer" className="bg-white text-blue-800 font-bold px-2 py-1 rounded-lg text-sm shadow hover:shadow-md transition transform hover:scale-105">
              View Recipe
            </a>
          </div>
          
        ))}
      </div>
    </div>
  );
}

export default Diet;
