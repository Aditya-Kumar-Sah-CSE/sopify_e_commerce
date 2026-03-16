import Navbar from "./components/navbar/Navbar"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Cart from "./pages/Cart"
import Shop from "./pages/Shop"
import ShopCategory from "./pages/ShopCategory"
import Product from "./pages/Product"
import LoginSignup from "./pages/LoginSignup"
function App() {
 
  return (
    <div>
      <BrowserRouter>
      
       <Navbar/>
       <Routes>
        <Route path="/" element={<Shop/>}/>
    <Route path="/mens" element={<ShopCategory category="men"/>} />
    <Route path="/womens" element={<ShopCategory category="women"/>} />
    <Route path="/kids" element={<ShopCategory category="kid"/>} />
<Route path="/product" element={<Product/>} />
<Route path=":productId" element={<Product/>} />
<Route path="/cart" element={<Cart/>} />
<Route path="/login" element={<LoginSignup/>} />



       </Routes>
      </BrowserRouter>
     
    </div>
  )
}

export default App
