import React from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import ShoppingListsRoute from "./routes/ShoppingListsRoute";
import ShoppingListDetailRoute from "./routes/ShoppingListDetailRoute";

function App() {
  return (
    <Routes>
      {/* přesměrování rootu na /shopping-lists */}
      <Route path="/" element={<Navigate to="/shopping-lists" replace />} />
      <Route path="/shopping-lists" element={<ShoppingListsRoute />} />
      <Route path="/shopping-lists/:id" element={<ShoppingListDetailRoute />} />
    </Routes>
  );
}

export default App;
