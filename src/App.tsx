
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import RecipeDetailPage from './pages/RecipeDetailPage'

function App() {


  return (
    <div>
      <h1>Recipes App</h1> 
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/recipe/:idMeal" element={<RecipeDetailPage />} />
        </Routes>
    </div>
  )
}

export default App