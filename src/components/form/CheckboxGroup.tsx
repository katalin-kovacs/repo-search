import {
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormHelperText,
  SxProps,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

interface CheckboxGroupProps {
  legend: string;
  fields: { name: string; label: string }[];
  error?: boolean;
  errorMessage?: boolean | string;
  variant?: "standard" | "outlined" | "filled" | undefined;
  sx?: SxProps;
}

export function CheckboxGroup({
  legend,
  fields,
  error,
  errorMessage,
  variant,
  sx,
}: CheckboxGroupProps) {
  const { control } = useFormContext();

  return (
    <FormControl component="fieldset" error={error} variant={variant} sx={sx}>
      <FormLabel component="legend">{legend}</FormLabel>
      <FormGroup row>
        {fields.map((field) => (
          <Controller
            key={field.name}
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <FormControlLabel
                control={
                  <Checkbox checked={controllerField.value} onChange={controllerField.onChange} />
                }
                label={field.label}
              />
            )}
          />
        ))}
      </FormGroup>
      {error && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
}
