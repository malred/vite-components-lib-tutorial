import './App.css'
import {MalButton} from "./includes/react-components/mal-react-components.es.js";

function App() {

    return (
        <div>
            <MalButton>
                hello
            </MalButton>
            <MalButton size={"lg"}>
                lg
            </MalButton>
            <MalButton size={"md"}>
                md
            </MalButton>
            <MalButton size={"sm"}>
                sm
            </MalButton>
        </div>
    )
}

export default App
