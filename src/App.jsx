
import { useState } from 'react'
import './App.css'

function App() {
  const [color, setcolor] = useState("olive")
 

  return (
    <div className='w-full h-screen duration-200' style={{ backgroundColor: color }}>

      <div className='fixed  flex flex-wrap justify-center  bottom-16 inset-x-0 px-2   '>
        <div className='flex flex-wrap justify-center gap-3 bg-amber-50 px-3 py-3 rounded-3xl '>
          <button className='bg-red-500 outline-none px-4 py-1 rounded-2xl text-white' onClick={()=>setcolor("red")}>red</button>
          <button className='bg-blue-500 outline-none px-4 py-1 rounded-2xl text-white' onClick={()=>setcolor("blue")}>blue</button>
          <button className='bg-purple-500 outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("purple")}>purple</button>
          <button className='bg-orange-500 outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("orange")}>orange</button>
          <button className='bg-yellow-500 outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("yellow")}>yellow</button>
          <button className='bg-green-500 outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("green")}>green</button>
          <button className='bg-pink-500 outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("pink")}>pink</button>
          <button className='bg-black outline-none px-4 py-1 rounded-2xl text-white'onClick={()=>setcolor("black")}>black</button>
        </div>
      </div>

    </div>
  )
}

export default App
