import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const App = () => {

  const [name, setname] = useState("")
  const [num, setnum] = useState(0)

  let getData = async ()=>{
    let result = await axios.get("https://randomuser.me/api/");
    setname(result.data.results[0].name.first+" "+result.data.results[0].name.last )
  }

  useEffect(() => {
    getData()
  }, [num])
  
  let incNum = ()=>{
    setnum(num+1);
  }
  return (
    <div>
      <h1>Get a username on increase of count</h1>
      {num}
      <br />
      <button onClick={incNum} className='p-2 bg-red-500 text-white border-none rounded'>Increase</button>
      <h1 className='font-bold text-2xl'>Your username is {name}</h1>
    </div>
  )
}

export default App