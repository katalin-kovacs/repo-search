import React from "react";
import {
  Box,
  FormControl,
  FormLabel,
  Grid,
  Input,
  Radio,
  RadioGroup,
  Slider,
  Typography,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

interface RangeFilterFieldProps {
  name: string;
  icon: React.ReactNode;
  label: string;
  step: number;
  maxValue: number;
}

export default function RangeFilterField({
  name,
  icon,
  label,
  step,
  maxValue,
}: RangeFilterFieldProps) {
  const { control, watch, register, setValue } = useFormContext();
  const type = watch(`${name}.type`);

  return (
    <FormControl
      component="fieldset"
      variant="standard"
      sx={{ mt: 2, width: { xs: "100%", sm: "50%" } }}
    >
      <FormLabel htmlFor={`${name}.value`} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {icon}
        {label}
      </FormLabel>

      <RadioGroup row>
        <Controller
          name={`${name}.type`}
          control={control}
          defaultValue="greaterThan"
          render={({ field }) => (
            <RadioGroup row {...field}>
              <FormControlLabel value="equal" control={<Radio />} label="Equal" />
              <FormControlLabel value="greaterThan" control={<Radio />} label="Greater than" />
              <FormControlLabel value="lessThan" control={<Radio />} label="Less than" />
              <FormControlLabel value="between" control={<Radio />} label="Between" />
            </RadioGroup>
          )}
        />
      </RadioGroup>

      {type !== "between" ? (
        <TextField
          id={`${name}.value`}
          variant="filled"
          type="number"
          label="Value"
          {...register(`${name}.value`)}
        />
      ) : (
        <Box>
          <Grid container spacing={2} alignItems="center">
            <Grid>
              <Typography variant="body2">Min</Typography>
              <Controller
                name={`${name}.min`}
                control={control}
                render={({ field }) => (
                  <Input
                    size="small"
                    type="number"
                    value={field.value ?? 0}
                    onChange={(e) => {
                      const newMin = Number(e.target.value);
                      field.onChange(newMin);
                      const max = watch(`${name}.max`) ?? maxValue;
                      if (newMin > max) {
                        setValue(`${name}.max`, newMin);
                      }
                    }}
                    inputProps={{ step, min: 0, max: maxValue }}
                  />
                )}
              />
            </Grid>

            <Grid sx={{ width: 350 }}>
              <Controller
                name={name}
                control={control}
                render={({ field }) => {
                  const min = field.value?.min ?? 0;
                  const max = field.value?.max ?? maxValue;
                  return (
                    <Slider
                      value={[min, max]}
                      onChange={(_, newValue) => {
                        if (Array.isArray(newValue)) {
                          const [newMin, newMax] = newValue;
                          field.onChange({ ...field.value, min: newMin, max: newMax });
                        }
                      }}
                      valueLabelDisplay="auto"
                      marks
                      step={step}
                      min={0}
                      max={maxValue}
                    />
                  );
                }}
              />
            </Grid>

            <Grid>
              <Typography variant="body2">Max</Typography>
              <Controller
                name={`${name}.max`}
                control={control}
                render={({ field }) => (
                  <Input
                    size="small"
                    type="number"
                    value={field.value ?? maxValue}
                    onChange={(e) => {
                      const newMax = Number(e.target.value);
                      field.onChange(newMax);
                      const min = watch(`${name}.min`) ?? 0;
                      if (newMax < min) {
                        setValue(`${name}.min`, newMax);
                      }
                    }}
                    inputProps={{ step, min: 0, max: maxValue }}
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
      )}
    </FormControl>
  );
}
