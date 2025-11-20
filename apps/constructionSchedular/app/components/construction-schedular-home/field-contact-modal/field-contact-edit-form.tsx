import React from "react";
import { useForm } from "@tanstack/react-form";
import { Check } from "lucide-react";
import { FormInputField } from "./field-contact-modal.utils";
import type { FieldContactData } from "./field-contact-modal.utils";

interface FieldContactEditFormProps {
  defaultValues: FieldContactData;
  onSave: (data: FieldContactData) => void;
}

export function FieldContactEditForm({
  defaultValues,
  onSave,
}: FieldContactEditFormProps) {
  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => onSave(value),
  });

  return (
    <form onSubmit={form.handleSubmit} className="p-2 space-y-4">
      <FormInputField
        label="Name"
        name="name"
        placeholder="Enter name"
        form={form}
      />

      {/* RD/DM Radio */}
      <form.Field
        name="type"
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

      <button
        type="submit"
        className="flex items-center gap-2 px-3.5 py-2.5 text-white bg-[#E31837] rounded-md"
      >
        <Check size={20} /> Save details
      </button>
    </form>
  );
}
