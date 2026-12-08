
import { useState } from "react";
import axios from "axios";
const url = "http://localhost:3000/";
const SignUp = ()=> {
    const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,//...spread operator 
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => { //asynchronous
    e.preventDefault();//to prevent the refresh page

    try {
      const response = await axios.post(`${url}create`,formData);
      console.log(response.data);
      alert("Signup Successgful");

      setFormData({
        name:"",
        email:"",
        password:"",
      });
    } catch (error){
      console.error(error);
      alert("SignUp Failed");
    }
  };
      
  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <label>User ID</label>
        <input
          type="number"
          name="id"
          placeholder="Enter your ID"
          value={formData.id}
          onChange={handleChange}
          required
        />

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;