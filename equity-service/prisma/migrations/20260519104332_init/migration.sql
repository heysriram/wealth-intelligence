-- CreateTable
CREATE TABLE "EquityUser" (
    "investor_id" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "pan_number" TEXT NOT NULL,
    "demat_account" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EquityUser_pkey" PRIMARY KEY ("investor_id")
);

-- CreateTable
CREATE TABLE "Stock" (
    "stock_id" TEXT NOT NULL,
    "stock_symbol" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "exchange" TEXT NOT NULL,

    CONSTRAINT "Stock_pkey" PRIMARY KEY ("stock_id")
);

-- CreateTable
CREATE TABLE "EquityHolding" (
    "holding_id" TEXT NOT NULL,
    "investor_id" TEXT NOT NULL,
    "stock_id" TEXT NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,
    "avg_buy_price" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "EquityHolding_pkey" PRIMARY KEY ("holding_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EquityUser_email_key" ON "EquityUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "EquityUser_pan_number_key" ON "EquityUser"("pan_number");

-- CreateIndex
CREATE UNIQUE INDEX "EquityUser_demat_account_key" ON "EquityUser"("demat_account");

-- CreateIndex
CREATE UNIQUE INDEX "Stock_stock_symbol_key" ON "Stock"("stock_symbol");

-- AddForeignKey
ALTER TABLE "EquityHolding" ADD CONSTRAINT "EquityHolding_investor_id_fkey" FOREIGN KEY ("investor_id") REFERENCES "EquityUser"("investor_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EquityHolding" ADD CONSTRAINT "EquityHolding_stock_id_fkey" FOREIGN KEY ("stock_id") REFERENCES "Stock"("stock_id") ON DELETE RESTRICT ON UPDATE CASCADE;
