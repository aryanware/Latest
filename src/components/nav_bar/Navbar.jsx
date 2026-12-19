import React from 'react'
import { useState } from 'react'


const task =[
  {id:1, title:"G-Wagon"},
  {id:2, title:"Fortuner"},
  {id:3, title:"Range Rover"},
  {id:4, title:"RX-100"},

]
const Navbar = ({title}) => {
    const[count,setcount] = useState(0);
  return (
    <div>
      <ul>
        {task.map((task)=>(
          <li key ={task.id}> {task.title}</li>
        ))}
      </ul>
      <h1>{title}</h1>
      <h1>{count}</h1>
      <button onClick={()=>setcount(count+1)}>addition</button>
    </div>
  )
}

export default Navbar
