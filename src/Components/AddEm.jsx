import React from 'react';
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { Button, Col, Form, InputGroup, Row, Container } from 'react-bootstrap';

function AddEm() {

  const navigate = useNavigate();
  const [validated, setValidated] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    contactno: "",
    department: "", 
    salary: "",
    status: "",

  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name === "contactno") {
      const onlyNumbers = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: onlyNumbers });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const existingData =
      JSON.parse(localStorage.getItem("employee-records")) || [];

    const newEmployee = {
      id: Date.now(),
      ...formData
    };

    const updatedData = [...existingData, newEmployee];
    localStorage.setItem("employee-records", JSON.stringify(updatedData));

    alert("Employee Added Successfully");

    setFormData({
      id: "",
      name: "",
      email: "",
      contactno: "",
      department: "",
      salary: "",
      status: "",
    });
  };


  return (
    <>
      <h1 className='text-center mt-5'>Add Employee Data</h1>
      <Container className="d-flex justify-content-center align-items-center mt-5 ">
        <div style={{ backgroundColor: "#e8dadf", width: "50%", border: "1px solid gray", padding: "70px", borderRadius: "50px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>

          <Form validated={validated} onSubmit={handleSubmit}>
            <Row className='mb-3'>
              <Form.Group as={Col} md="12" controlId="validationCustom01">
                <Form.Label>Employee ID</Form.Label>
                <Form.Control name="id" required type="number" placeholder="Enter Your Id" value={formData.id} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className='mb-3'>
              <Form.Group as={Col} md="12" controlId="validationCustom02">
                <Form.Label>Employee name</Form.Label>
                <Form.Control name="name" required type="text" placeholder="Enter Employee Name" value={formData.name} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md="12" controlId="validationCustomUsername">
                <Form.Label>Employee EmailID</Form.Label>
                <Form.Control name="email" type="email" placeholder="Enter Your Mail id" required value={formData.email} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md="12" >
                <Form.Label>Contact Number</Form.Label>
                <Form.Control name="contactno" type="tel" maxLength="10" placeholder="Enter Your Contact Number" required value={formData.contactno} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md="12" >
                <Form.Label>Employee Department</Form.Label>
                <Form.Control name="department" type="text" placeholder="Enter Your Department Name" required value={formData.department} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md="12" >
                <Form.Label>Employee Salary</Form.Label>
                <Form.Control name="salary" type="number" placeholder="Enter Your Salary" required value={formData.salary} onChange={handleChange} />
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md="12" >
                <Form.Label>Employee Status</Form.Label>
                <Form.Select name="status" type="text" placeholder="Enter Your Status" required value={formData.status} onChange={handleChange}
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </Form.Select>
              </Form.Group>
            </Row>

            <Button type="submit" >Add Employee Data</Button>
            <Button variant="success" className="ms-3" onClick={() => navigate("/view")}>View Data</Button>
          </Form>
        </div>
      </Container>
    </>
  );
}

export default AddEm;
