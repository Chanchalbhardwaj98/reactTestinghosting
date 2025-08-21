import React from 'react'
import { useState } from 'react';

const Userform = () => {

const [userDetails, setUserDetails] = useState({
  name: "",
  email: "",
  password: "",
  course: "",
  department: "",
  address: "",
});
  
const [userList, setUserList] = useState([]);

const handleChange = (e) => {
  const { name, value } = e.target;
  setUserDetails((prev) => ({
    ...prev,
    [name]: value,
  }));
};


const onSave = (e) => {
  e.preventDefault();
  setUserList((prev) => [...prev, userDetails]);
  setUserDetails({
    name: "",
    email: "",
    password: "",
    course: "",
    department: "",
    address: "",
  });
};



  
    
  return (
    <div>
      <form>

        <label htmlFor="name">User Name:</label>
        <input type="text" id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)}/>
        <br /><br />

        <label htmlFor="email">Email::</label>
        <input type="text" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
        <br /><br />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
        <br /><br />

        <label htmlFor="course">Course:</label>
        <input type="text" id="course" name="course" required value={course} onChange={(e) => setCourse(e.target.value)}/>
        <br /><br />

        <label htmlFor="department">Department:</label>
        <input type="text" id="department" name="department" required value={department} onChange={(e) => setDepatment(e.target.value)}/>
        <br /><br />

        <label htmlFor="address">Address:</label>
        <input type="text" id="address" name="address" required value={address} onChange={(e) => setAddress(e.target.value)}/>
        <br /><br />

          {/* <input type="submit" value="Submit" onClick={handledata} /><br></br> */}
         

        <button type="button" onClick={onSave}>Save</button>

        <hr/>

      <h3>User list</h3>
      {UserList.map((data, index) => {
        return (
          <div key={index}>
            <h4>{index + 1}</h4>
            <div>{data.name}</div>
            <div>{data.email}</div>
            <div>{data.password}</div>
            <div>{data.course}</div>
            <div>{data.department}</div>
            <div>{data.address}</div>

            </div>
        );
      })}

       
        
      </form>

      </div>
  )
}
export default Userform;
