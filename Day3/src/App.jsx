import { useState } from 'react'
import './App.css'

function App() {
  const [like,setLikes] = useState(false);

  const handleClick=()=>{
    setLikes(!like);
  }

  return(
    <div className="container">
      <button onClick={handleClick}>{like?<i class="fa-regular fa-heart"></i>:<i class="fa-solid fa-heart"></i>}</button>
    </div>
  )
}

export default App
