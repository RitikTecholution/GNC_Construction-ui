import { InputText } from "primereact/inputtext";

export type FormInputProps = {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  form: any;
  formLabelClass?: string;
};

export interface FieldContactData {
  name: string | null;
  title:string | null;
  address: string | null;
  city: string | null;
  county: string | null;
  state: string | null;
  zipCode: string | null;
  homeTelephone: string | null;
  mobileTelephone: string | null;
  officeTelephone: string | null;
  fax: string | null;
  email: string | null;
}

export const detailRows = [
  {
    type: "single",
    label: "Address",
    key: "address",
  },
  {
    type: "grid",
    fields: [
      { label: "City", key: "city" },
      { label: "County", key: "county" },
    ],
  },
  {
    type: "grid",
    fields: [
      { label: "State", key: "state" },
      { label: "Zip Code", key: "zipCode" },
    ],
  },
  {
    type: "grid",
    fields: [
      { label: "Home Telephone", key: "homeTelephone" },
      { label: "Mobile Telephone", key: "mobileTelephone" },
    ],
  },
  {
    type: "grid",
    fields: [
      { label: "Office Telephone", key: "officeTelephone" },
      { label: "Fax", key: "fax" },
    ],
  },
  {
    type: "single",
    label: "Electronic mail",
    key: "email",
  },
];

export const FormInputField = ({
  label,
  name,
  placeholder,
  type = "text",
  form,
}: FormInputProps) => {
  return (
    <div>
      <label className="block text-sm text-[#344054] font-medium mb-2">
        {label}
      </label>

      <form.Field
        name={name}
        children={(field: any) => (
          <InputText
            type={type}
            value={field.state.value ?? ""}
            onChange={(e) => field.handleChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3.5 py-2.5 rounded-md placeholder:text-base"
          />
        )}
      />
    </div>
  );
};

export const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="font-medium mb-2 text-[#94A3B8] text-sm">{label}</p>
    <p className="text-base text-medium text-[#344054]">{value}</p>
  </div>
);
