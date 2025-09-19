import Dashbord from "./components/Dashbord";
import Navbar from "./components/Navbar";
import ContextProvider from "./Context/ContextProvider";
import View from "./components/View";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";


function App() {
  return (
    <ContextProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashbord />} />
          
          <Route path="/view/:id" element={<View />} />
        </Routes>
      </BrowserRouter>
    </ContextProvider>
  );
}

export default App;
