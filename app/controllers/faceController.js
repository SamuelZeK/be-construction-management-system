import * as faceapi from "face-api.js";
import faceModel from "../models/faceModel.js";

const FACE_SIMILARITY_THRESHOLD = 0.6;

const getFaceDescriptions = (req, res) => {};

const saveFaceDescriptions = async (req, res) => {
  let response;
  const { userId, descriptions } = req.body;
  // const descriptions = [];
  // for (let image of req.files) {
  //   const img = loadImage(image.tempFilePath);
  //   const detection = faceapi
  //     .detectSingleFace(img)
  //     .withFaceLandmarks()
  //     .withFaceDescriptors();
  //   descriptions.push(detection.description);
  }
  try {
    const face = new faceModel({ user, descriptions });
    await face.save();
    response = { success: true, face };
  } catch {
    response = { success: false, message: "Error saving face" };
  }
  res.json(response);
};

const verifyFace = (req, res) => {
  let response;
  const { userId } = req.body;
  const img = loadImage(req.files[0].tempFilePath);
  const descriptor = faceapi
    .detectSingleFace(img)
    .withFaceLandmarks()
    .withFaceDescriptor();
  try {
    const face = faceModel.find({ user: userId });
    const faceMatcher = new faceapi.FaceMatcher(face.descriptors);
  } catch {}
};
