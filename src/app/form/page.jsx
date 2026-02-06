"use client";

import React, { useState, useEffect } from "react";
import "./style.css";
const Page = () => {
  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    id: "null",
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
  });
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };
  // Read Data on table on saved table data
  useEffect(() => {
    const savedData = localStorage.getItem("tableData");
    if (savedData) {
      setTableData(JSON.parse(savedData));
    }
  }, []);

  // SAVE DATA on table
  useEffect(() => {
    localStorage.setItem("tableData", JSON.stringify(tableData));
  }, [tableData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validation()) {
      return;
    }
    if (editIndex !== null) {
      const updateTable = tableData.map((item, index) =>
        index === editIndex ? formData : item,
      );
      setTableData(updateTable);
      setEditIndex(null);
    } else {
      setTableData((prev) => [...prev, formData]);
    }

    console.log("formData", formData);
    setFormData({
      id: "",
      name: "",
      email: "",
      phone: "",
      password: "",
      address: "",
    });
    setErrors({});
  };
  const handleEdit = (index) => {
    setFormData(tableData[index]);
    setEditIndex(index);
  };
  const handleDelete = (indexToDelete) => {
    const updatedData = tableData.filter(
      (item, index) => index !== indexToDelete,
    );
    setTableData(updatedData);
  };
  const validation = () => {
    let newError = {};
    if (!formData.name.trim()) {
      newError.name = "Name is required to fill";
    }
    if (!formData.email.trim()) {
      newError.email = "Email is required to fill";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newError.email = "Enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newError.phone = "Phone number is required to fill";
    } else if (formData.phone.length !== 10) {
      newError.phone = "Phone number should be 10 digits only";
    }
    if (!formData.password.trim()) {
      newError.password = "Password is required to fill";
    } else if (formData.password.length < 6) {
      newError.password = "Password must be atlest 6 characters";
    }
    if (!formData.address.trim()) {
      newError.address = "Address is required to fill";
    }
    setErrors(newError);

    return Object.keys(newError).length === 0;
  };
  const filterdData = tableData.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLocaleLowerCase()) ||
      item.email.toLowerCase().includes(search.toLocaleLowerCase()),
  );
  const rowsPerPage = 5;
  const totalPages = Math.ceil(filterdData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const pagination = filterdData.slice(startIndex, endIndex);

  return (
    <section className="form-section">
      <div className="container-fluid">
        <div className="row align-item-center">
          <div className="col-md-5">
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <h4 className="mb-3 fw-bold">User Form</h4>

                <div className="row justify-content-center">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <small className="text-danger">{errors.name}</small>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <small className="text-danger">{errors.email}</small>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Phone <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        name="phone"
                        placeholder="Enter Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                      {errors.phone && (
                        <small className="text-danger">{errors.phone}</small>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Password <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      {errors.password && (
                        <small className="text-danger">{errors.password}</small>
                      )}
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="form-group">
                      <label>
                        Address <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className="form-control"
                        name="address"
                        placeholder="Enter Address"
                        value={formData.address}
                        onChange={handleChange}
                      ></textarea>
                      {errors.address && (
                        <small className="text-danger">{errors.address}</small>
                      )}
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="form-group d-flex" style={{ gap: "10px" }}>
                      <button className="btn btn-success w-100" type="submit">
                        {editIndex !== null ? "Save" : "Submit"}
                      </button>
                      {editIndex !== null && (
                        <button
                          type="button"
                          className="btn btn-danger w-100"
                          onClick={() => {
                            setEditIndex(null);
                            setFormData({
                              name: "",
                              email: "",
                              phone: "",
                              password: "",
                              address: "",
                            });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="col-md-7">
            <div className="table-form-container">
              <div className="row">
                <div className="col-md-4">
                  <h4 className="mb-3 fw-bold">User Records</h4>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-12">
                  <div className="table-responsive">
                    <table className="table table-form">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Password</th>
                          <th>Address</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filterdData.length === 0 ? (
                          <tr>
                            <td colSpan="7" className="text-center">
                              No Records Found
                            </td>
                          </tr>
                        ) : (
                          pagination.map((item, index) => {
                            const actualIndex = startIndex + index;
                            return (
                              <tr key={actualIndex + 1}>
                                <td>{actualIndex + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.phone}</td>
                                <td>******</td>
                                <td>{item.address}</td>
                                <td>
                                  <div className="dropdown-group dropdown">
                                    <button
                                      style={{
                                        background: "none",
                                        boxShadow: "none",
                                        color: "grey",
                                      }}
                                      className="btn dropdown-toggle w-100"
                                      type="button"
                                      data-bs-toggle="dropdown"
                                      aria-expanded="false"
                                    >
                                      ⋮
                                    </button>

                                    <ul className="dropdown-menu">
                                      <li>
                                        <button
                                          className="dropdown-item"
                                          onClick={() => handleEdit(actualIndex)}
                                        >
                                          Edit
                                        </button>
                                      </li>

                                      <li>
                                        <button
                                          className="dropdown-item"
                                          onClick={() => handleDelete(actualIndex)}
                                        >
                                          Delete
                                        </button>
                                      </li>
                                    </ul>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="col-md-12">
                  <div
                    className="d-flex justify-content-center align-items-center"
                    style={{ gap: "10px" }}
                  >
                    {/* Prev Button */}
                    <button
                      className="btn btn-outline-primary"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      {"<"}
                    </button>

                    {/* Page Numbers */}
                    <strong className="fw-bold">
                      Page {currentPage} of {totalPages}
                    </strong>

                    {/* Next Button */}
                    <button
                      className="btn btn-outline-primary"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      {">"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
