import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createRecord = async (req: any, res: Response) => {
  try {
    const { amount, type, category, date, description } = req.body;
    const userId = req.user.userId;

    const record = await prisma.financialRecord.create({
      data: {
        amount: parseFloat(amount),
        type,
        category,
        date: new Date(date),
        description,
        userId
      }
    });

    res.status(201).json({ success: true, record });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getRecords = async (req: any, res: Response) => {
  try {
    const userId = req.user.userId;
    const { category, type, startDate, endDate } = req.query;

    let where: any = { userId };

    if (category) where.category = category;
    if (type) where.type = type;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate as string);
      if (endDate) where.date.lte = new Date(endDate as string);
    }

    const records = await prisma.financialRecord.findMany({
      where,
      orderBy: { date: 'desc' }
    });

    res.json({ success: true, records });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateRecord = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { amount, type, category, date, description } = req.body;

    const record = await prisma.financialRecord.update({
      where: { id: parseInt(id) },
      data: { 
        amount: amount ? parseFloat(amount) : undefined,
        type, 
        category, 
        date: date ? new Date(date) : undefined, 
        description 
      }
    });

    res.json({ success: true, record });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteRecord = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.financialRecord.delete({
      where: { id: parseInt(id) }
    });

    res.json({ success: true, message: "Record deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};