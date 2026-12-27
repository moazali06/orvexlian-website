import API from "./api";

export const getCategories = () => API.get("blogcategory/");
export const createCategory = (data) => API.post("blogcategory/", data);

export const getBlogs = () => API.get("blog/");
export const createBlog = (data) => API.post("blog/", data);