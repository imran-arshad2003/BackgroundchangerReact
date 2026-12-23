import './index.css'
import { useState } from 'react'



function App() {
function headingcolor() {
  if (color === "yellow") {
    return "black"
    
  }
  if (color === "blue") {
    return "black"
    
  }
  if (color === "orange") {
    return "black"
    
  }
  
}
  const [color, setcolor] = useState("black")

  return (
   <div style={{backgroundColor: color}}>

   <h1 style={{color:headingcolor()}}
    className=' text-4   xl text-center text-blue-500 font-black'>Background Color Changer</h1>

   <div className='w-full h-screen flex gap-2 items-end justify-center pb-8 overflow-hidden'>

      <button class=" bg-blue-600 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer" onClick={()=>setcolor("blue")}>Blue</button>
      <button class=" bg-yellow-400 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer" onClick={()=>setcolor("yellow")}>Yellow</button>
      <button class=" bg-red-600 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer"onClick={()=>setcolor("red")}>Red</button>
      <button class=" bg-pink-600 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer" onClick={()=>setcolor("pink")}>Pink</button>
      <button class=" bg-orange-600 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer" onClick={()=>setcolor("orange")}>Orange</button>
      <button class=" bg-green-600 relative overflow-hidden rounded-md px-5 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 font-bold cursor-pointer" onClick={()=>setcolor("green")}>Green</button>
   </div>
   </div>
  )
}

export default App
