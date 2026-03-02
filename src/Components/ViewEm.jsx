import React, { useState, useEffect } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";

function ViewEm() {

    const [records, setRecords] = useState([]);
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("employee-records")) || [];
        setRecords(data);
    }, []);

    const handleDelete = (id) => {

        if (window.confirm("Are you sure you want to delete?")) {

            const updatedData = records.filter((record) => record.id !== id);

            setRecords(updatedData);

            localStorage.setItem(
                "employee-records",
                JSON.stringify(updatedData)
            );
        }
    };

    const navigate = useNavigate();
    const handleEdit = (record) => {


        localStorage.setItem("edit-employee", JSON.stringify(record));

        navigate("/edit");

    };


    return (
        <>
            <h1 className="text-center mt-5">View Employee Data</h1>

            <Container className="mt-5" style={{ width: "100%", border: "1px solid gray", padding: "70px", borderRadius: "50px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
                {records.length === 0 ? (
                    <p>No Data Found</p>
                ) : (

                    <Table striped bordered hover>
                        <thead >
                            <tr>
                                <th>i   d</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {records.map((record) => (
                                <tr key={record.id}>
                                    <td>{record.id}</td>
                                    <td>{record.name}</td>
                                    <td>{record.email}</td>
                                    <td>{record.contactno}</td>
                                    <td>{record.department}</td>
                                    <td>{record.salary}</td>
                                    <td>
                                        {record.status === "Active"
                                            ? "Active"
                                            : "Inactive"}
                                    </td>
                                    <td>
                                        <button className="me-2 bg-danger border-0 pe-2 ps-2 text-white" size="sm" onClick={() => handleEdit(record)}>Edit</button>
                                        <button className="bg-success border-0 pe-2 ps-2 text-white" size="sm" onClick={() => handleDelete(record.id)}>Delete</button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </Container>
        </>
    );
}

export default ViewEm;
