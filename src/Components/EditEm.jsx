import React, { useState, useEffect } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function EditEm() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        id: "",
        name: "",
        email: "",
        contactno: "",
        department: "",
        salary: "",
        status: ""
    });

    useEffect(() => {

        const record = JSON.parse(localStorage.getItem("edit-employee"));

        if (record) {
            setFormData(record);
        }
    }, []);


    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "contactno") {
            const onlyNumbers = value.replace(/\D/g, "");
            setFormData({ ...formData, [name]: onlyNumbers });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleUpdate = (e) => {

        e.preventDefault();

        const existingData =
            JSON.parse(localStorage.getItem("employee-records")) || [];

        const updatedData = existingData.map((record) =>
            record.id === formData.id ? formData : record
        );

        localStorage.setItem(
            "employee-records",
            JSON.stringify(updatedData)
        );

        localStorage.removeItem("edit-employee");

        alert("Employee Data Updated Successfully");

        navigate("/view");

    };

    return (
        <>
            <h1 className="text-center mt-5">Edit Student Data</h1>
            <Container className="d-flex justify-content-center align-items-center mt-5">
                <div style={{ backgroundColor: "#e8dadf", width: "50%", border: "1px solid gray", padding: "70px", borderRadius: "50px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>

                    <Form onSubmit={handleUpdate}>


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
                                        <Form.Control name="salary" type="text" placeholder="Enter Your Salary" required value={formData.salary} onChange={handleChange} />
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
                
                    <Button type="submit" variant="warning" className="ms-3">Update Data</Button>
                </Form>
            </div>
        </Container >
        </>
    );
}

export default EditEm;
