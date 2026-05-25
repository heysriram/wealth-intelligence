import { getAllSchemes } from "../repositories/schemes.repository";

export const fetchSchemes = async () => {

  return await getAllSchemes();
};