import { getAllStocks } from "../repositories/stocks.repository";

export const fetchStocks = async () => {
  return getAllStocks();
};