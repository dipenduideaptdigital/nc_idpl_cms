import { StatusCodes } from "http-status-codes";
import { AppError } from "../errors/AppError.js";
import { hasPermission } from "../utils/permissionPolicy.js";

export const requireAnyPermission = (...permissions) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError("Authentication required.", StatusCodes.UNAUTHORIZED));
  }
  if (permissions.some((permission) => hasPermission(req.user, permission))) {
    return next();
  }
  return next(new AppError("Required permission missing.", StatusCodes.FORBIDDEN));
};

export const requirePermission = (requiredPermission) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        throw new AppError("Authentication required. Token missing or invalid.", StatusCodes.UNAUTHORIZED);
      }

      if (hasPermission(user, requiredPermission)) return next();

      // Access Denied Fallback
      throw new AppError(
        `Action restricted. You lack the necessary authorization module clearance: [${requiredPermission}]`, 
        StatusCodes.FORBIDDEN
      );

    } catch (error) {
      next(error);
    }
  };
};