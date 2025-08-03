import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { validateForm } from './validation';

export default function CreateStudent() {
  const [errors, setErrors] = useState({});
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    department: "",
    healthStatus: "",
    emergencyContact: "",
  });

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validateForm(student);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      axios.post("http://localhost:3000/students", student)
        .then(() => { navigate('/'); })
        .catch((err) => {
          console.error('Error in saving student data', err);
        });
    } else {
      console.log('Form submission failed due to validation errors');
    }
  }

  return (
    <>
      <div className='text-bg-primary p-4'>
        <h2>Add Student</h2><hr />
      </div>
      <div className='container mt-3'>
        <div className='text-end mb-3'>
          <Link to='/' className="btn btn-sm btn-success">Students</Link>
        </div>
        <div className='row justify-content-center'>
          <div className='col-md-6'>
            <form className=''>
              {errors.name && <span className='text-danger'>*{errors.name}</span>}
              <div className="input-group mb-3">
                <input
                  type="text"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, name: e.target.value })}
                  placeholder='Student Name'
                />
              </div>

              {errors.email && <span className='text-danger'>*{errors.email}</span>}
              <div className="input-group mb-3">
                <input
                  type="email"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, email: e.target.value })}
                  placeholder='Student Email'
                />
              </div>

              {errors.phone && <span className='text-danger'>*{errors.phone}</span>}
              <div className="input-group mb-3">
                <input
                  type="text"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, phone: e.target.value })}
                  placeholder='Student Contact Number'
                />
              </div>

              {errors.dob && <span className='text-danger'>*{errors.dob}</span>}
              <div className="input-group mb-3">
                <input
                  type="date"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, dob: e.target.value })}
                  placeholder='Student Date of Birth'
                />
              </div>

              {errors.department && <span className='text-danger'>*{errors.department}</span>}
              <div className="input-group mb-3">
                <input
                  type="text"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, department: e.target.value })}
                  placeholder='Student Department'
                />
              </div>

              {errors.healthStatus && <span className='text-danger'>*{errors.healthStatus}</span>}
              <div className="input-group mb-3">
                <input
                  type="text"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, healthStatus: e.target.value })}
                  placeholder='Health Status (e.g., Good, Requires Attention)'
                />
              </div>

              {errors.emergencyContact && <span className='text-danger'>*{errors.emergencyContact}</span>}
              <div className="input-group mb-3">
                <input
                  type="text"
                  required
                  className='form-control'
                  onChange={(e) => setStudent({ ...student, emergencyContact: e.target.value })}
                  placeholder='Emergency Contact'
                />
              </div>

              <button className="btn btn-success" onClick={handleSubmit}>Save Details</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
