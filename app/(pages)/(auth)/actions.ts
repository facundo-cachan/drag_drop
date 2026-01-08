import type { RequestResponse } from "@/app/types";

export const signIn = async (
  formData: FormData,
): Promise<RequestResponse<any>> => {
  return {
    statusCode: 200,
    data: {
      token: process.env.NEXT_PUBLIC_JWT_TOKEN,
    },
  };
};

export const signOut = async (): Promise<RequestResponse<any>> => {
  sessionStorage.removeItem(String(process.env.NEXT_PUBLIC_APP_NAME));

  return {
    statusCode: 200,
  };
};
