import React from 'react'

const Childe = (props) => {
  const {data} = props;
  console.log("Childe spread");
  return (
    <div>
      <h1>Child {props.data}</h1>
      
    </div>
  );
};

export default Childe;
