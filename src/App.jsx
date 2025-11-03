import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/home/home";
import { MainLayout } from "./layout/main-layout";
import { ProductDetails } from "./pages/product-details/product-details";
import { ProfileLayout } from "./layout/profile-layout";
import { Obuna } from "./pages/profile-details/obuna";
import { Sozlamalar } from "./pages/profile-details/sozlamalar";
import { Xisob } from "./pages/profile-details/xisob";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<Obuna />} />
            <Route path="sozlamalar" element={<Sozlamalar />} />
            <Route path="xisob" element={<Xisob />} />
          </Route>
          <Route path="*" element={<h1>Not Found</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
