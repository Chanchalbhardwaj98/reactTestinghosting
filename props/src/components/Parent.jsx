import React from 'react'
import Childe from './Childe'

const Parent = (props) => {
  return (
    <div>
      <h1>Parent</h1>
      <Childe data={"Winner"}></Childe>
    </div>
  )
}

export default Parent
