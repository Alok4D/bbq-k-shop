import type { Response } from "express";
import type { ApiResponse, PaginationMeta } from "@bbq-k-shop/shared-types";

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  payload: {
    message: string;
    data?: T;
    meta?: PaginationMeta;
  },
): void => {
  const response: ApiResponse<T> = {
    success: statusCode >= 200 && statusCode < 300,
    message: payload.message,
    data: payload.data,
    meta: payload.meta,
  };

  res.status(statusCode).json(response);
};
