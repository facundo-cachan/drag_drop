export const statusCodes: { [key: number]: string } = {
  200: "success",
  201: "created",
  204: "no_content",
  400: "bad_request",
  401: "unauthorized",
  403: "forbidden",
  404: "not_found",
  409: "conflict",
  500: "internal_server_error",
};
export interface RequestResponse<T = unknown> {
  message: string;
  statusCode: number;
  data?: T;
}

export interface DatetimeProps {
  created_at: Date;
  updated_at: Date;
}
