import React, { useState } from 'react';

const New = () => {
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
        <input
          type="text"
          id="name"
          name="name"
          required
          value={userDetails.name}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={userDetails.email}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          required
          value={userDetails.password}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="course">Course:</label>
        <input
          type="text"
          id="course"
          name="course"
          required
          value={userDetails.course}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="department">Department:</label>
        <input
          type="text"
          id="department"
          name="department"
          required
          value={userDetails.department}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="address">Address:</label>
        <input
          type="text"
          id="address"
          name="address"
          required
          value={userDetails.address}
          onChange={handleChange}
        />
        <br /><br />

        <button type="button" onClick={onSave}>Save</button>
      </form>

      <hr />
      <h3>User List</h3>
      {userList.map((data, index) => (
        <div key={index} style={{ marginBottom: '10px' }}>
          <h4>User {index + 1}</h4>
          <div>Name: {data.name}</div>
          <div>Email: {data.email}</div>
          <div>Password: {data.password}</div>
          <div>Course: {data.course}</div>
          <div>Department: {data.department}</div>
          <div>Address: {data.address}</div>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default New;
