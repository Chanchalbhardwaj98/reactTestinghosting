import React from 'react'

const Form = () => {
  return (
    <>
       <div>
          <label for="exampleFormControlInput1" className="form-label">Enter your name</label>
            <input type="user name" class="form-control" id="exampleFormControlInput1" placeholder="Enter your name"></input>
       </div>
       <div>
       <label for="exampleFormControlInput2" className="form-label">Enter your email</label>
            <input type="email" class="form-control" id="exampleFormControlInput2" placeholder="Enter your email"></input>
         </div>   
         <div>
       <label for="exampleFormControlInput3" className="form-label">Mobile Number</label>
            <input type="phone" class="form-control" id="exampleFormControlInput3" placeholder="Mobile number"></input>
         </div>
         <div>
       <label for="exampleFormControlInput4" className="form-label">Password</label>
            <input type="Password" class="form-control" id="exampleFormControlInput4" placeholder="Password"></input>
         </div>
         <div>
       <label for="exampleFormControlInput5" className="form-label">Sign Up</label>
            <input type="Sign up" class="form-control" id="exampleFormControlInput5" placeholder="Sign up"></input>
         </div>  
    </>
  );
};

export default Form;