import {Route, Routes} from "react-router-dom"
import './App.css'
import Home from "./components/Home.tsx";
import {Paths} from "./utils/paths.ts";
import ShoppingCart from "./components/ShoppingCart.tsx";
import Customers from "./components/Customers.tsx";
import Orders from "./components/Orders.tsx";

import Bread from "./components/Bread.tsx";
import Dairy from "./components/Dairy.tsx";
// import Layout from "./components/navigation/Layout.tsx";
// import ProductLayout from "./components/navigation/ProductLayout.tsx";
import ErrorPage from "./components/servicePages/ErrorPage.tsx";
// import Navigation from "./components/navigation/Navigation.tsx";
import {navItems, productsItems} from "./utils/constants.ts";
import NavigationDesktop from "./components/navigation/NavigationDesktop.tsx";
// import Products from "./components/Products.tsx";
import Login from "./components/servicePages/Login.tsx";
import Logout from "./components/servicePages/Logout.tsx";


function App() {

    return (
        <Routes>
            {/*<Route path={Paths.HOME} element={<Layout/>}>*/}
            <Route path={Paths.HOME} element={<NavigationDesktop items={navItems}/>}>
                <Route index element={<Home/>}/>
                <Route path={Paths.CART} element={<ShoppingCart/>}/>
                <Route path={Paths.CUSTOMERS} element={<Customers/>}/>
                <Route path={Paths.ORDERS} element={<Orders/>}/>
                {/*<Route path={Paths.PRODUCTS} element={<ProductLayout/>}>*/}
                {/*<Route path={Paths.PRODUCTS} element={<Navigation items={productsItems}/>}>*/}
                <Route
                    path={Paths.PRODUCTS}
                    element={<NavigationDesktop items={productsItems} showBackButton />}
                >
                    <Route path={Paths.BREAD} element={<Bread />} />
                    <Route path={Paths.DAIRY} element={<Dairy />} />
                </Route>

                <Route path={Paths.LOGIN} element={<Login/>}/>
                <Route path={Paths.LOGOUT} element={<Logout/>}/>

                <Route path={'*'} element={<ErrorPage/>}/>
            </Route>
        </Routes>
    )
}

export default App;
