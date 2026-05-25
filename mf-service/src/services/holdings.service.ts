import {
  createHolding,
  getCustomerHoldings,
} from "../repositories/holdings.repository";

export const fetchCustomerHoldings = async (
  customerRef: string
) => {

  return await getCustomerHoldings(customerRef);
};

export const addHolding = async (
  data: any
) => {

  return await createHolding(data);
};