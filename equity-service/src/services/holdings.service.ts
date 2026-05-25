import {
  createHolding,
  getInvestorHoldings,
} from "../repositories/holdings.repository";

export const fetchInvestorHoldings = async (
  investorId: string
) => {
  return await getInvestorHoldings(investorId);
};

export const addHolding = async (data: any) => {
  return await createHolding(data);
};