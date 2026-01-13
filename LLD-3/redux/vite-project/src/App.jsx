import Counter from "./Component/Counter";
import "./App.css";
import ShowInventory from "./Component/ShowInventory";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Counter />} />
          <Route path="/inventory" element={<ShowInventory />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
