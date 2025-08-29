const { userData, empData } = require("../model/user.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const mongoose = require("mongoose");
const express = require("express");
const SECRET_KEY = "Api";

const getEmployeeData = (req, res) => {
  empData.find({}, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
};
const postEmployeeData = async (req, res) => {
  try {
    const { name, email, phone, address, department, company } = req.body;
    const emp = new empData({
      name: name,
      email: email,
      phone: phone,
      address: address,
      department: department,
      company: company,
    });
    await emp.save().then((data) => {
      res.json({ message: "successfully insert", success: true, result: data });
    });
  } catch (err) {
    res.json({ message: "Please fill the all detail", success: false });
  }
};
// const registrationRequest = async (req, res) =>{
//     try {
//         const { firstName, lastName, email, phone, password, conpassword } = req.body;
//         const user = new userData({
//             firstName: firstName,
//             lastName: lastName,
//             email: email,
//             phone: phone,
//             password: password,
//             conpassword: conpassword
//         })
//         await user.save().then(() => {
//             res.json({ message: "Sign Up successfully", success: true});
//         })
//     }
//     catch (err) {
//         res.json({ message: "some thing went wrong!", success: false });
//     }
// }

const registrationRequest = async (req, res) => {
  const { firstName, lastName, email, phone, password, conpassword } = req.body;
  try {
    const existingUser = await userData.findOne({ email: email });
    if (existingUser) {
      return res.json({ message: "user already exist", success: false });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userData.create({
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      password: hashedPassword,
      conpassword: hashedPassword,
    });
    const token = jwt.sign({ email: user.email }, SECRET_KEY);
    res
      .status(201)
      .json({ message: "Register successfully", success: true, token: token });
  } catch {
    res.json("something went wrong");
  }
};
// const loginRequest = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await userData.find({ email: email, password: password });
//         if (user.length > 0) {
//             res.json({ message: "Login Successfully", success: true })
//         }
//         else {
//             res.json({ message: "User not Found", success: false })
//         }
//     }
//     catch (err) {
//         res.json({ message: "incorrect email password" })
//     }
// }

const loginRequest = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await userData.findOne({ email: email });
    if (!existingUser) {
      return res.json({ message: "user not found", success: false });
    }
    const matchPassword = await bcrypt.compare(password, existingUser.password);
    if (!matchPassword) {
      return res.json({ message: "Invalid Credential", success: false });
    }
    const token = jwt.sign({ email: existingUser }, SECRET_KEY);
    res.json({ message: "Login successfully", success: true, token: token });
  } catch {
    res.json({ message: "something went wrong" });
  }
};
const deleteRequest = (req, res) => {
  let { id } = req.params;
  id = mongoose.Types.ObjectId(id);

  empData.findByIdAndDelete(id, (err, result) => {
    if (err) {
      res.json(err);
    } else {
      res.json({ message: "Delete succesfully", success: true });
    }
  });
};
const updateRequest = (req, res) => {
  let { _id } = req.body;
  id = mongoose.Types.ObjectId(_id);
  const { name, email, phone, address, department, company } = req.body;
  empData.findByIdAndUpdate(
    _id,
    {
      name: name,
      email: email,
      phone: phone,
      address: address,
      department: department,
      company: company,
    },
    (err, result) => {
      if (err) {
        res.json({ message: "some thing went wrong", success: false });
      } else {
        res.json({ message: "record updated successfully.", success: true });
      }
    }
  );
};
const getDonutData = (req, res) => {
  empData
    .find()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      res.send(err);
    });
};
const postDonut = async (req, res) => {
  try {
    const { label, id } = req.body;
    if (id === "companyId") {
      await empData.find({ company: label }).then((data) => {
        res.json({ result: data });
      });
    } else {
      await empData.find({ department: label }).then((data) => {
        res.json({ result: data });
      });
    }
  } catch (err) {
    res.json({ err });
  }
};

module.exports = {
  registrationRequest,
  getEmployeeData,
  loginRequest,
  deleteRequest,
  postEmployeeData,
  updateRequest,
  getDonutData,
  postDonut,
};
