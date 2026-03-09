import { BrowserRouter, Routes, Route } from "react-router-dom";

import Inspection from "./pages/Inspection";
import Terms from "./pages/Terms";
import Success from "./pages/Success";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Inspection />} />

        <Route path="/terms" element={<Terms />} />

        <Route path="/success" element={<Success />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;