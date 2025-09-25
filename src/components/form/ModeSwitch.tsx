import { Controller, useFormContext } from "react-hook-form";
import { FormControlLabel, Switch } from "@mui/material";

interface ModeSwitchProps {
  name: string;
  label: string;
}

export function ModeSwitch({ name, label }: ModeSwitchProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel control={<Switch {...field} checked={field.value} />} label={label} />
      )}
    />
  );
}
