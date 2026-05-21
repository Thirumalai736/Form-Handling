import React, { useState } from "react";
import bg from "../assets/image.png"
import "./form.css";

function Userform() { 
 
    const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    phone: "",
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmit, setSubmit] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(form);
    setSubmit(true);
  }
 
  return (
    <div>
      {!isSubmit &&(
      <form class="form" onSubmit={handleSubmit}>
        <fieldset class="card" >
        
          <span >FORM DETAILS</span><br/><br/>
          <label><span>USERNAME:</span></label>
          <input type="text" name="name" placeholder="Enter your name" onChange={(e)=>setForm({...form,name:e.target.value})}/><br/><br/>
          <label><span>EMAIL:</span></label>
          <input type="email" name="email" placeholder="Enter your email" onChange={(e)=>setForm({...form,email:e.target.value})}/><br/><br/>
          <label><span>PASSWORD:</span></label>
          <input type="password" name="password" placeholder="Enter your password" onChange={(e)=>setForm({...form,password:e.target.value})}/><br/><br/>
          <label><span>DOB:</span></label>
          <input type="date" name="dob" placeholder="Enter your DOB" onChange={(e)=>setForm({...form,dob:e.target.value})}/><br/><br/>
          <label><span>PHONE:</span></label>
          <input type="number" name="phone" placeholder="Enter your PN No" onChange={(e)=>setForm({...form,phone:e.target.value})}/><br/><br/>
          <button type="submit">
            SUBMIT
          </button>
        </fieldset>
      </form>
      )
    }
    <br/>
    {
      isSubmit && submittedData &&(
        <>
          <h2>Subimtted Data</h2>
          <p>NAME: {submittedData.name}</p>
                <p>EMAIL: {submittedData.email}</p>
                <p>PASSWORD: {submittedData.password}</p>
                <p>DOB: {submittedData.dob}</p>
                <p>PHONE: {submittedData.phone}</p>
                </>
          
      )
    }
    </div>
  );
}

export default Userform;
