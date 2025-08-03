import axios from 'axios';
import React, { useState,useEffect } from 'react'
import { Link ,useNavigate, useParams} from 'react-router-dom'
import { validateForm } from './validation';
export default function UpdateEmp()
{
   const [errors,setErrors]=useState({});
   const [date,setDate]=useState("")

 const navigate=useNavigate()
 let {id}=useParams();
 
 const [employee,setEmployee]=useState({name:"",email:"",phone:"",doj:"",dept:"",salary:""})
 useEffect(()=>{
   axios.get("http://localhost:3000/"+id)
   .then((r)=>{setEmployee(r.data)
    let  date=new Date(r.data.doj);
    const formatter=new Intl.DateTimeFormat('en-Ca',{dateStyle:'short'});
    setDate(formatter.format(date));



   })
 },[id])
 function handleSubmit(e){
  e.preventDefault()
  
const newErrors=validateForm(employee);
setErrors(newErrors);
  if(Object.keys(newErrors).length==0)
  {
  axios.put("http://localhost:3000/"+id,employee)
  .then((r)=>{navigate('/')})
 }
 else{
console.log('form submission failed due to validation error')
 }
 }
  return (

    <>
    <div className='text-bg-primary p-4'>
   <h2>Update Employee {employee.name} </h2><hr/></div>
   <div className='container mt-3'>
   <div className='text-end mb-3'>
   <Link to ='/' className="btn btn-sm bttn-success">Employees 
   </Link>
   </div>
  <div className='row justify-content-center'>
   <div className='col-md-6 '>
   <form  className='' >
   {errors.name && <span className='text-danger'>*{errors.name}</span>}
    <div className="input-group mb-3">
      <input type="text "required className='form-control'onChange={(e)=>setEmployee({...employee,name:e.target.value})} placeholder='Employee Name'  value={employee.name} />
    </div>
    {errors.email && <span className='text-danger'>*{errors.email}</span>}
    <div className="input-group mb-3">
      <input type="email" required className='form-control'onChange={(e)=>setEmployee({...employee,email:e.target.value})} placeholder='Employee Email' value={employee.email} />
    </div>
    {errors.phone && <span className='text-danger'>*{errors.phone}</span>}
    <div className="input-group mb-3">
      <input type="text" required className='form-control'onChange={(e)=>setEmployee({...employee,phone:e.target.value})} placeholder='Employee Contact Number' value={employee.phone}/>
    </div>
  

    {errors.doj && <span className='text-danger'>*{errors.doj}</span>}
    <div className="input-group mb-3">
      <input type="date" required className='form-control'onChange={(e)=>setEmployee({...employee,doj:e.target.value})} placeholder='Employee Date  of Joining' value={date} />
    </div>

    {errors.dept && <span className='text-danger'>*{errors.dept}</span>}
    <div className="input-group mb-3">

      <input type="text" required className='form-control'onChange={(e)=>setEmployee({...employee,dept:e.target.value})} placeholder='Employee Department' value={employee.dept}/>
    </div>

    {errors.salary && <span className='text-danger'>*{errors.salary}</span>}
    <div className="input-group mb-3">
      <input type="text" required className='form-control'onChange={(e)=>setEmployee({...employee,salary:e.target.value})} placeholder='Employee Salary' value={employee.salary} />
    </div>
    <button className="btn btn-success" onClick={handleSubmit}>Save Details</button>
   </form>
   </div>
</div>
</div>
</>

  )
}
