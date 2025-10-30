import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6060/api",
});

//get all post
export const GetPosts = async () => await API.get("/");
//create post
export const CreatePost = async (data) => await API.post("/", data);
//genrate image
export const GenerateAIImage = async(data) => await API.post("/genrate-image", data);