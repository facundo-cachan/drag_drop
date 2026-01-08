import { faker } from "@faker-js/faker";

import type { RequestResponse } from "@/app/types";

export const getAll = async (_: unknown, formData: FormData): Promise<RequestResponse<any>> => {
  console.log(Object.fromEntries(formData));

  return {
    statusCode: 200,
    message: "SuccessOrganizationsFound",
    data: Array.from({ length: 10 }, () => ({
      id: faker.number.int(),
      name: faker.company.name(),
    })),
  }
}