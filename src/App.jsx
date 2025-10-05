import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import PetAdoptionForm from './Components/PetAdoptionForm'
import FormResultPage from "./Components/FormResultPage";

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PetAdoptionForm/>} />
        <Route path="/results" element={<FormResultPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
