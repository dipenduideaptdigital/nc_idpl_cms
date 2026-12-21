import { StatusCodes } from "http-status-codes";
import { AppError } from "../errors/AppError.js";
import { hasPermission, isLiveOrScheduled } from "./permissionPolicy.js";

export const assertPublishAccess = (actor, permission, ...records) => {
  if (records.some(isLiveOrScheduled) && !hasPermission(actor, permission)) {
    throw new AppError("Publishing permission required for live or scheduled content.", StatusCodes.FORBIDDEN);
  }
};