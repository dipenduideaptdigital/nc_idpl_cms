import { StatusCodes } from "http-status-codes";
import { asyncHandler } from "../../shared/utils/asyncHandler.js";
import { sendResponse } from "../../shared/utils/apiResponse.js";
import * as service from "./systemState.service.js";

export const getSystemStateController = asyncHandler(async (req, res) => {
  const config = await service.getSystemStateConfig();
  const isSuperAdmin = req.user.systemRole?.slug === "SUPER_ADMIN";
  const responseData = isSuperAdmin ? config : {
    state: config.state,
    enabledBy: config.enabledBy,
    enabledAt: config.enabledAt,
  };
  
  sendResponse({
    res,
    statusCode: StatusCodes.OK,
    message: "System state configuration retrieved successfully.",
    data: responseData
  });
});

export const updateSystemStateController = asyncHandler(async (req, res) => {
  const updatedConfig = await service.updateSystemStateConfig(
    req.body,
    req.user.id,
    req.user.name
  );

  sendResponse({
    res,
    statusCode: StatusCodes.OK,
    message: `System successfully transitioned to ${updatedConfig.state} mode.`,
    data: updatedConfig
  });
});