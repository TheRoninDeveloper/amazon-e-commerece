import React from 'react';
import './style.css'
import Home from "./Components/Home.jsx";
import 'react-router-dom'
import {Routes,Route} from "react-router-dom";
import Signin from "./pages/Signin.jsx";
import Login from "./pages/login.jsx";
import CreateAccount from "./pages/CreateAccount.jsx";
import EmailChecker from "./pages/EmailChecker.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage.jsx";
const App = () => {

    return (
        <div >


            {<Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/signin" element={<Signin/>}/>
                <Route path="/signup" element={<CreateAccount/>}/>
                 <Route path="/checker" element={<EmailChecker/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/:category" element={<CategoryPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>}

        </div>
    );
};

export default App;
