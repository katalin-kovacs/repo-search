import { Box, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { ReactNode } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

interface DateRangeFilterFieldProps {
  name: string;
  label: string;
  icon?: ReactNode;
}

export function DateRangeFilterField({ name, label, icon }: DateRangeFilterFieldProps) {
  const { control } = useFormContext();
  const type = useWatch({ control, name: `${name}.type` });

  return (
    <FormControl component="fieldset" variant="standard" sx={{ mt: 2 }} fullWidth>
      <FormLabel sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {icon}
        {label}
      </FormLabel>

      <Controller
        name={`${name}.type`}
        control={control}
        render={({ field }) => (
          <RadioGroup row value={field.value} onChange={field.onChange}>
            <FormControlLabel value="before" control={<Radio />} label="Before" />
            <FormControlLabel value="onOrBefore" control={<Radio />} label="On or before" />
            <FormControlLabel value="after" control={<Radio />} label="After" />
            <FormControlLabel value="onOrAfter" control={<Radio />} label="On or after" />
            <FormControlLabel value="between" control={<Radio />} label="Between" />
          </RadioGroup>
        )}
      />

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {type === "between" ? (
          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Controller
              name={`${name}.min`}
              control={control}
              render={({ field }) => (
                <DatePicker
                  label="Start Date"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) => field.onChange(date?.toDate() ?? null)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                      inputProps: { readOnly: true },
                    },
                  }}
                />
              )}
            />
            <Controller
              name={`${name}.max`}
              control={control}
              render={({ field }) => (
                <DatePicker
                  label="End Date"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) => field.onChange(date?.toDate() ?? null)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                      inputProps: { readOnly: true },
                    },
                  }}
                />
              )}
            />
          </Box>
        ) : (
          <Controller
            name={`${name}.date`}
            control={control}
            render={({ field }) => (
              <DatePicker
                sx={{ mt: 2 }}
                label="Created Date"
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) => field.onChange(date?.toDate() ?? null)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small",
                    inputProps: { readOnly: true },
                  },
                }}
              />
            )}
          />
        )}
      </LocalizationProvider>
    </FormControl>
  );
}
