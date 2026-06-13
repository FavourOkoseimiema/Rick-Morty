import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Characters from "./Pages/Characters";
import Details from "./Pages/CharacterDetails";
import NotFound from "./Pages/NotFound";
import NavBar from "./Pages/NavBar";

function App() {
  return (
    <BrowserRouter>
    <NavBar/>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/characters" element={<Characters />} />

        <Route
          path="/characters/:id"
          element={<Details />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;