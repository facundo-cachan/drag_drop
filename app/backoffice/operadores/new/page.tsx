'use client';

import { useActionState, useEffect } from "react";

import { add } from "../actions";
import { statusCodes } from "@/app/types";
import { Form, PageHeader } from "@/components";
import { useLayout, useNotification } from "@/providers";

const PageOperadoresNew = () => {
  const { t } = useLayout();
  const { notify } = useNotification();
  const [state, formAction, isPending] = useActionState(add, undefined);

  useEffect(() => {
    if (state) {
      notify(statusCodes[state.statusCode], t(state.message));
    }
  }, [state, isPending]);

  return (
    <>
      <PageHeader title={`${t("New")} ${t("Operator")}`} />
      <Form action={formAction}
        id="operadores_new"
        submit={{ label: t("Submit"), disabled: isPending }}
        inputs={{
          className: "input-group",
          data: [
            {
              name: "name",
              placeholder: t("name")
            },
            {
              name: "lastName",
              placeholder: t("lastName")
            },
            {
              name: "enrollNumber",
              placeholder: t("enrollNumber")
            },
            {
              name: "issueDate",
              placeholder: t("issueDate"),
              type: "date"
            },
            {
              name: "organization",
              placeholder: t("organization")
            },
            {
              name: "stateGovernmentLevel1",
              placeholder: t("stateGovernmentLevel1")
            },
            {
              name: "stateGovernmentLevel2",
              placeholder: t("stateGovernmentLevel2")
            },
            {
              name: "stateGovernmentLevel3",
              placeholder: t("stateGovernmentLevel3")
            },
          ]
        }}
      />

    </>
  );
}

export default PageOperadoresNew;