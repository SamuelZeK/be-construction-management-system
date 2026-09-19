import projectModel from "../models/projectModel.js";
// import userController from "./userController.js";

const getProjects = async (req, res) => {
  const {
    id,
    projectId,
    contractorId,
    crewId,
    projectName,
    contractorName,
    crewName,
  } = req.body;
  let response;
  let queryObject = {};
  if (projectId) queryObject = { ...queryObject, projectId };
  if (contractorId) queryObject = { ...queryObject, contractorId };
  if (crewId) queryObject = { ...queryObject, crews: { $in: [crewName] } };
  if (projectName) queryObject = { ...queryObject, projectName };
  if (contractorName) queryObject = { ...queryObject, contractorName };
  if (crewName) queryObject = { ...queryObject, crews: { $in: [crewName] } };
  try {
    const projects = await projectModel.find(queryObject).populate("tasks");
    console.log("Here is projects", projects);
    response = {
      success: true,
      data: projects,
      data: projects.map((project) => ({
        ...project.toObject(),
        id: project._id,
      })),
    };
    console.log("projects", projects);
  } catch (error) {
    response = { success: false, message: "Error getting projects", error };
  }
  console.log("response from getProjects", response);
  res.json(response);
};

const createProject = async (req, res) => {
  const { projectName, contractorEmail, location } = req.body;
  let response;
  try {
    const contractor = await getUserByEmail(contractorEmail);
    if (!contractor)
      throw new Error(`No contractor with ${contractorEmail} email`);
    const project = new projectModel({
      name,
      contractor: contractor.id,
      location,
    });
    contractor.projects.push(project);
    await project.save();
    await contractor.save();
    response = { succcess: true, project: { ...project, id: project._id } };
  } catch (error) {
    response = { success: false, message: "Error", error };
  }
  // console.log(response);
  res.json(response);
};

const addCrewsToProject = async (req, res) => {
  const { projectName, crews } = req.body;
  let response;
  try {
    const project = projectModel.findOne({ name: projectName });
    if (!project) throw new Error("Project not found");
    project.crews = [...project.crews, ...crews];
    await crews.forEach((crew) => {
      crew.projects.push(project);
      crew.save();
    });
    await project.save();

    reponse = { success: true, crews: project.crews };
  } catch (error) {
    response = { success: false, message: "Error adding crews to project" };
  }
  console.log(response);
  res.json(response);
};

const completeProject = async (req, res) => {
  const { projectName } = req.body;
  let response;
  try {
    const project = projectModel.findOne({ name: projectName });
    if (!project) throw new Error("Could not find project to complete it");
    project.complete = true;
    await project.save();
    response = { success: true, project };
  } catch (error) {
    response = { success: false, message: "Error in completing project" };
    // console.log(error)
  }
  // console.log(response)
  res.json(response);
};

const getTasksByProject = async (req, res) => {
  const { projectName } = req.body;
  let response;
  try {
    const project = await projectModel.find({ name: projectName });
    if (!project)
      throw new Error("Project name not found in getting tasks by project");
    response = { success: true, tasks: project.tasks };
  } catch (error) {
    response = {
      success: false,
      message: "Error getting tasks by project",
    };
  }
  // console.log(response);
  res.json(response);
};

export { getProjects, createProject, addCrewsToProject, completeProject };
