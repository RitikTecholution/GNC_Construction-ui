import React from "react";
import { useForm } from "@tanstack/react-form";
import { FormInputField } from "./field-contact-modal.utils";
import type { FieldContactData } from "./field-contact-modal.utils";
import { useUpdateRd } from "../../../services/construction-schedular-form";
import { Button } from "primereact/button";
import toast from "react-hot-toast";
import { getAxiosErrorMessage } from "@libs/utils";
import { toastConfig } from "../../../toast.config";

interface FieldContactEditFormProps {
  defaultValues: FieldContactData;
  onHide: () => void;
}

const getDiff = (original: any, updated: any) => {
  const diff: any = {};
  for (const key in updated) {
    if (updated[key] !== original[key]) {
      diff[key] = updated[key];
    }
  }
  return diff;
};

export function FieldContactEditForm({
  defaultValues,
  onHide,
}: FieldContactEditFormProps) {
  const estimationNumber =
    Number(
      new URLSearchParams(window.location.search).get("estimationNumber"),
    ) || 66;

  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => handleSave(value),
  });

  const { mutate: updateRd, isPending } = useUpdateRd();

  const handleSave = (formData: any) => {
    const changedPayload = getDiff(defaultValues, formData);

    if (Object.keys(changedPayload).length === 0) {
      toast("No changes detected", {
        ...toastConfig.toastOptions.warning,
      });
      return;
    }

    updateRd(
      {
        siteNumber: estimationNumber,
        payload: changedPayload,
      },
      {
        onSuccess: () => {
          toast.success("Field contact details updated successfully");
          onHide();
        },
        onError: (err) => {
          toast.error(getAxiosErrorMessage(err));
        },
      },
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault(); // stops native submit
        e.stopPropagation(); // stops PrimeReact dialog from catching event
        form.handleSubmit(); // manually invoke tanstack submit
      }}
      className="p-2 space-y-4"
    >
      <FormInputField
        label="Name"
        name="name"
        placeholder="Enter name"
        form={form}
      />

      {/* RD/DM Radio */}
      <form.Field
        name="title"
        children={(field) => (
          <div className="flex gap-4 my-4">
            {["RD", "DM"].map((value) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  value={value}
                  checked={field.state.value === value}
                  onChange={(e) =>
                    field.handleChange(
                      e.target.value as typeof field.state.value,
                    )
                  }
                  className="w-4 h-4 cursor-pointer"
                />
                <span>{value}</span>
              </label>
            ))}
          </div>
        )}
      />

      <FormInputField
        label="Address"
        name="address"
        placeholder="Enter address"
        form={form}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormInputField
          label="City"
          name="city"
          placeholder="Enter city"
          form={form}
        />
        <FormInputField
          label="County"
          name="county"
          placeholder="Enter county"
          form={form}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormInputField
          label="State"
          name="state"
          placeholder="Enter state"
          form={form}
        />
        <FormInputField
          label="Zip Code"
          name="zipCode"
          placeholder="Enter zip code"
          form={form}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormInputField
          label="Home Telephone"
          name="homeTelephone"
          placeholder="Enter home telephone"
          form={form}
        />
        <FormInputField
          label="Mobile Telephone"
          name="mobileTelephone"
          placeholder="Enter mobile telephone"
          form={form}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormInputField
          label="Office Telephone"
          name="officeTelephone"
          placeholder="Enter office telephone"
          form={form}
        />
        <FormInputField
          label="Fax"
          name="fax"
          placeholder="Enter fax"
          form={form}
        />
      </div>

      <FormInputField
        label="Email"
        name="email"
        placeholder="Enter email"
        type="email"
        form={form}
      />

      <Button
        type="submit"
        label={isPending ? "Saving..." : "Save details"}
        icon="pi pi-check"
        loading={isPending}
        className="!bg-[#E31837] rounded-md !border-none"
      />
    </form>
  );
}
