import * as canvas from "canvas"
import faceapi from "face-api.js"
import faceModel from "../models/faceModel.js"
async function uploadImage(images, user) {
    const descriptions = []
    for (let image of images) {
        const img = canvas.loadImage(image);
        const detection = faceapi.detectSingleFace(img).withFaceLandmarks().withFaceDescriptors();
        descriptions.push(detection.description);
    }
    const newFace = new faceModel({user, descriptions})
    await newFace.save()
}