import './App.css'
import Button from "./components/button";

function App() {

  return (
      <div>
          <Button>
            base
          </Button>
          <Button size={"lg"}>
            lg
          </Button>
          <Button size={"md"}>
            md
          </Button>
          <Button size={"sm"}>
            sm
          </Button>
      </div>
  )
}

export default App
