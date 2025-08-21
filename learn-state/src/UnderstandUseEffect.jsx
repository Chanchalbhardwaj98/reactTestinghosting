import React, { useState } from 'react'

const UnderstandUseEffect = () => {
  const [count, setCount] = useState(0);
  const onCouterIncreases = () => {
    setCount(count + 1)
  }
  const oncounterDecreases = () => {
    setCount(count-1);
  };

  console.log(Rendering)
  return (
    <div>
      <h1>Counter app</h1>
      <button>Plus(+1)</button>

      
      <h3>{count}</h3>
      <button>Subtract(-1)</button>
    </div>
  )
}

export default UnderstandUseEffect
