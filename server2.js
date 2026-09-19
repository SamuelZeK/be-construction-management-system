import express from "express";
import cors from "cors";
import userModel from "./app/models/userModel.js";
import connectToDB from "./app/config/db.js";
import projectModel from "./app/models/projectModel.js";
import dotenv from "dotenv";
// import

dotenv.config();

connectToDB("MONGO_URL");

async function run() {
  // let user = new userModel({
  //   email: "fdsafbsghjfkjlfkljsfsdklajtegf@example.com",
  //   password: "fkj;dfjksa;",
  //   firstName: "fsfdsfsdfsd",
  //   lastName: "ji",
  //   role: "crew",
  // });
  // await user.save();

  // // user = await userModel.findOne({ email: "aajkjlfaeejf@example.com" });
  // const project = new projectModel({
  //   name: "Project 4",
  //   contractor: user._id,
  //   location: { latitude: 9, longitude: 42 },
  //   crews: [],
  // });
  // // await project.save();
  // //   await user.save();
  // console.log(user);
  // console.log(project);
  // await project.save();
  const projects = await userModel.aggregate([
    {
      $lookup: {
        from: "projects",
        localField: "projects",
        foreignField: "_id",
        as: "probj",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "probj.contractor",
        foreignField: "_id",
        as: "contractor",
      },
    },
    {
      $addFields: {
        projectNames: {
          $map: {
            input: "$probj",
            in: "$$this.name",
          },
        },
      },
    },
    {
      $addFields: {
        contractorName: {
          $map: {
            input: "$contractor",
            in: "$$this.firstName",
          },
        },
      },
    },
    // { $match: { probj: { $elemMatch: { name: "Project 4" } } } },
  ]);
  console.log(projects);
  console.log(projects.length);
}
run();
