import { prisma } from "./config/db";

async function main() {
  await prisma.stock.createMany({
    data: [
      {
        stock_symbol: "RELIANCE",
        company_name: "Reliance Industries",
        exchange: "NSE",
      },

      {
        stock_symbol: "TCS",
        company_name: "Tata Consultancy",
        exchange: "NSE",
      },

      {
        stock_symbol: "INFY",
        company_name: "Infosys",
        exchange: "NSE",
      },
    ],
  });

  console.log("Stocks Seeded");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });