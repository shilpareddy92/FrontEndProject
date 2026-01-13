// // import Navbar from "./components/Navbar";
// // import Home from "./components/Home";
// // import About from "./components/About";
// // import Contact from "./components/Contact";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import { lazy, useEffect, useState } from "react";

// function App() {
//   const [HomePage, setHomePage] = useState(null);
//   const [AboutPage, setAboutPage] = useState(null);
//   const [ContactPage, setContactPage] = useState(null);

//   useEffect(()=>{
//      import("./components/Home").then((module) =>
//       setHomePage(() => module.default)
//     );
//   },[])

//   const loadHomePage = () => {
//     // import("./components/Home.js").then((module) => console.log(module));
//     import("./components/Home").then((module) =>
//       setHomePage(() => module.default)
//     );
//   };

//   const loadAboutPage = () => {
//     import("./components/About").then((module) =>
//       setAboutPage(() => module.default)
//     );
//   };

//   const loadContactPage = () => {
//     import("./components/Contact").then((module) =>
//       setContactPage(() => module.default)
//     );
//   };

//   return (
//     <BrowserRouter>
//       {/* <Navbar /> */}
//       <nav>
//         <ul>
//           <li>
//             <Link onClick={loadHomePage} to="/">
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link onClick={loadAboutPage} to="/about">
//               About
//             </Link>
//           </li>
//           <li>
//             <Link onClick={loadContactPage} to="/contact">
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </nav>
//       <Routes>
//         <Route path="/" element={HomePage ? <HomePage /> : <h1>Home Page Loading</h1>} />
//         <Route
//           path="/about"
//           element={AboutPage ? <AboutPage /> : <h1>About Page Loading</h1>}
//         />
//         <Route
//           path="/contact"
//           element={ContactPage ? <ContactPage /> : <h1>Conatct Page Loading</h1>}
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
