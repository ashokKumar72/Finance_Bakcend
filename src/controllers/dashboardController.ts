import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getDashboardSummary = async (req: any, res: Response) => {
  try {
    const userId = req.user.userId;

    const records = await prisma.financialRecord.findMany({
      where: { userId }
    });

    let totalIncome = 0;
    let totalExpense = 0;
    let categoryWise: any = {};

    records.forEach(record => {
      if (record.type === "INCOME") {
        totalIncome += record.amount;
      } else {
        totalExpense += record.amount;
      }

      if (!categoryWise[record.category]) {
        categoryWise[record.category] = { income: 0, expense: 0 };
      }
      
      if (record.type === "INCOME") {
        categoryWise[record.category].income += record.amount;
      } else {
        categoryWise[record.category].expense += record.amount;
      }
    });

    const netBalance = totalIncome - totalExpense;
    const recentActivity = records.slice(0, 5);

    res.json({
      success: true,
      summary: {
        totalIncome,
        totalExpense,
        netBalance,
        categoryWise,
        recentActivity
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};