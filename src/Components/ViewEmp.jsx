import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link ,useParams} from 'react-router-dom'
import userimg from "../assets/user.png"

export default function ViewEmp() {
  let {id}=useParams();
  const [employee,setEmployee]=useState({})
  const [date,setDate]=useState("")
  
  useEffect(()=>{
    axios.get("http://localhost:3000/"+id)
    .then((r)=>{setnpEmployee(r.data)
    
    let  date=new Date(r.data.doj);
    const formatter=new Intl.DateTimeFormat('en-Ca',{dateStyle:'short'});
    setDate(formatter.format(date));

  })
  },[])


  return (
    <>
      
    
     <div className='text-bg-primary p-4'>
    <h2>Employee Profile</h2><hr/></div>
    <div className='container mt-3'>
    <div className='text-end mb-3'>
    <Link to ='/' className="btn btn-sm bttn-success">Employees 
    </Link>
    </div>
  <div className='row'>
    <div className='col text-center pt-4'></div>

  </div>
  <div className="row">
<div className="col text-center pt-4">
{employee.image!=null ?
<img src={employee.image} alt="" height={200} width={200}/>
: <img src={userimg} alt="" height={200} width={200}/>}
<div className='mt-4'>
<Link to={"/image/"+id} className='text-success text-decoration-none'>Edit Image</Link>
</div> </div>
<div className='col'>
<h1>{employee.name}</h1> <hr />
<p>Working In {employee.dept} Department</p> <hr />
<p> Contact Details: {employee.email} | {employee.phone}</p> <hr /> <p>Joined On: {date}</p> <hr/>
</div>
</div>
</div>
</>
)}

