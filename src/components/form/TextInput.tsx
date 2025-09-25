import { TextField, TextFieldVariants } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { getErrorMessage } from "../../helpers/get-error-message-helper";

interface TextInputProps {
  name: string;
  type: string;
  variant: TextFieldVariants | undefined;
  fullWidth: boolean;
  label: string;
  rules?: any;
  [key: string]: any;
}

export function TextInput({
  name,
  type,
  variant,
  fullWidth,
  label,
  rules,
  ...rest
}: TextInputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <TextField
      label={label}
      type={type}
      variant={variant}
      fullWidth={fullWidth}
      error={!!errors?.[name]}
      helperText={getErrorMessage(errors?.[name])}
      {...register(name, rules)}
      {...rest}
    />
  );
}
