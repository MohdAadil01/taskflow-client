import apiService from "./apiService";

export const getAllProjects = async () => {
  const response = await apiService.get("/projects/");
  return response?.data;
};

export const createProject = async () => {
  const response = await apiService.post("/projects/");
  return response?.data;
};
export const updateProject = async (id: string) => {
  const response = await apiService.patch("/projects/" + id);
  return response?.data;
};
export const deleteProject = async (id: string) => {
  const response = await apiService.delete("/projects/" + id);
  return response?.data;
};
