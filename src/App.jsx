import {useState, useEffect} from "react"
import "./App.css";

function App() {
    const [mode, setMode] = useState(0);

    const handleMode=()=>{
        if(mode===0){
            setMode(1);
            document.body.style.backgroundColor="black";
            document.body.style.color="white";
        } else {
            setMode(0);
            document.body.style.backgroundColor="white";
            document.body.style.color="black";
        }
    }

    useEffect(()=>{
        localStorage.setItem("mode", mode);
    }, [mode])

  return (
    <div>
      <h1>{mode===0 ? "Light Mode" : "Dark Mode"}</h1>
      <button onClick={handleMode}>{mode===0 ? "Dark Mode" : "Light Mode"}</button>

    </div>
  )
}

export default App
