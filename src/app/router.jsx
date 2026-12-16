import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import BrandProvider from "../providers/BrandProvider";
import Home from "../pages/Home";

const ProductDetails = lazy(() => import("../pages/ProductDetails"));

function AppRouter() {
  return (
    <Routes>
      <Route path="/:brand/:locale" element={<BrandProvider />}>
        <Route index element={<Home />} />

        <Route
          path="products/:productId"
          element={
            <Suspense fallback={<div className="p-8">Loading product...</div>}>
              <ProductDetails />
            </Suspense>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/gear/en" replace />} />
      <Route path="*" element={<Navigate to="/gear/en" replace />} />
    </Routes>
  );
}

export default AppRouter;
