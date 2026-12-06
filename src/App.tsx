import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import Layout from "./components/layout/layout"
import Home from "./pages/Home"
import About from "./pages/About"
import Shop from "./pages/Shop"
import Contact from "./pages/Contact"
import Meal from "./pages/Meal"
import Cart from "./pages/Cart"
import Favorite from "./pages/Favorite"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="about" element={<About />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shope" element={<Navigate to="/shop" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="meal/:id" element={<Meal />} />
          <Route path="cart" element={<Cart />} />
          <Route path="favorite" element={<Favorite />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}
