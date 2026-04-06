import { Request, Response, NextFunction } from "express";

export const roleMiddleware = (allowedRoles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (!userRole) {
      return res.status(401).json({ error: "User role not found" });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ 
        error: "Access denied. Insufficient permissions" 
      });
    }

    next();
  };
};

export const isAdmin = roleMiddleware(["ADMIN"]);
export const isAnalyst = roleMiddleware(["ADMIN", "ANALYST"]);
export const isViewer = roleMiddleware(["ADMIN", "ANALYST", "VIEWER"]);