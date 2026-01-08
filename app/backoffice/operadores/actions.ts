import type { RequestResponse } from "@/app/types";

export const add = async (_: unknown, formData: FormData): Promise<RequestResponse> => {
  console.log(Object.fromEntries(formData));

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        statusCode: 200,
        message: "OperatorAdded",
      })
    }, 1500)
  })
}