import React from "react";
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddEm from './Components/AddEm'
import ViewEm from './Components/ViewEm'
import EditEm from './Components/EditEm';

function App() {

  return (
    <>  <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddEm/>} />
        <Route path="/view" element={<ViewEm/>} />
        <Route path="/edit" element={<EditEm/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
