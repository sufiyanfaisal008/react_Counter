import { useState } from 'react'
import './App.scss'

function App() {
  const [count, setCount] = useState(0)



  return (
    <>
    <div className='Container'>
    <h1>Counter</h1>
    <div className='count'>
    <button onClick={() => setCount(count + 1)}>- Add</button>
    <h2>{count}</h2>
    <button onClick={() => setCount(count - 1)}>- Sub</button>
    </div>
    </div>
    </>
  )
}

export default App
