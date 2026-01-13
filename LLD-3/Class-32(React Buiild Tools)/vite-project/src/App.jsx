import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import "./components/Navbar.css";
import "./components/Usercard.css"

function App() {
  //return <h1>Hello from Vite React</h1>
  return (
    <>
      <Navbar />
      <Usercard name="Dwaraka" email="dwaraka@gmail.com" designation='Test Lead' />
      <Usercard name="Shilpa" designation='SDE 2' email="shilpavallapureddy@gmail.com" />
     <Usercard name="Pradhyumna" designation='SDE 2' email="pradhyumna@gmail.com" />
      <Usercard />
    </>
  );
}

export default App;
// Fragment (<>...</>) groups multiple components without adding extra DOM nodes