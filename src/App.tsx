import { HashRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import Packages from "./pages/Packages";
import Occasions from "./pages/Occasions";
import CustomOrders from "./pages/CustomOrders";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

/**
 * نقطة الدخول للتطبيق.
 * HashRouter يضمن عمل الروابط بدون إعدادات خادم (Frontend only).
 */
export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:slug" element={<ProductDetails />} />
            <Route path="categories" element={<Categories />} />
            <Route path="packages" element={<Packages />} />
            <Route path="occasions" element={<Occasions />} />
            <Route path="custom-orders" element={<CustomOrders />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </CartProvider>
  );
}
