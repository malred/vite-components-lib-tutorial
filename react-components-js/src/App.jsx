import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from "@/src/components/button/index.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
          <Button>
           1
          </Button>
      </div>
  )
}

export default App
