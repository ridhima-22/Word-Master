import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import { useState } from "react";

let name = "harry";
function App() {
  const[mode,setMode] = useState('light');
  const toggleMode=()=>{
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = '#042743';
    }else{
      setMode('light')
      document.body.style.backgroundColor = 'white';
    }
  }
  return (
    <>
      
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode}></Navbar>
      <div className="container my-3">
      <TextForm heading="Enter the text to analyze below" mode={mode}></TextForm>
      {/* <About></About> */}
      </div>
      
    </>
  );
}

export default App;
