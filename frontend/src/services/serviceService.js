import api from "./api";

export const getAllServices = () => {
    return api.get("/services/all");
};