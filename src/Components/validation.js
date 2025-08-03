export function validateForm(student) {
    const errors = {};
  
    if (!student.name || student.name.trim() === "") {
      errors.name = "Name is required";
    }
  
    if (!student.email || !student.email.includes('@')) {
      errors.email = "Valid email is required";
    }
  
    if (!student.phone || !student.phone.match(/^\d{10}$/)) {
      errors.phone = "Valid 10-digit phone number required";
    }
  
    if (!student.dob) {
      errors.dob = "Date of birth is required";
    }
  
    if (!student.department || student.department.trim() === "") {
      errors.department = "Department is required";
    }
  
    if (!student.healthStatus || student.healthStatus.trim() === "") {
      errors.healthStatus = "Health status is required";
    }
  
    if (!student.emergencyContact || !student.emergencyContact.match(/^\d{10}$/)) {
      errors.emergencyContact = "Valid 10-digit emergency contact required";
    }
  
    return errors;
  }
  