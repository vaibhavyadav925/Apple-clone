import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Navbar from "./Navbar.jsx";
import Row from "./row.jsx";
import Row2 from "./row2.jsx";
import Row3 from "./Row3.jsx";
import Products from "./product.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Navbar />
    <Row />
    <Products />
    <Row2 />
    <Row3 />
  </StrictMode>
);
