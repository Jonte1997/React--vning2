import { useEffect } from "react";
import ProfileCard from "./components/ProfileCard";
import Temperature from "./components/Temperature";

function App() {
  useEffect(() => {
    console.log("Nu har appen laddats!")
  }, []);

  return (
    <div>
      <h1>{"det här är rubriken"}</h1>

      <ProfileCard
      name="Sara Nilsson"
      profession="Frontendutvecklare"
      city="Malmö"
      />

      <Temperature/>
    </div>
  );
}

export default App;

