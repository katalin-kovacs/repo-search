import { Box, Stack, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";
import StarIcon from "@mui/icons-material/Star";
import HeightIcon from "@mui/icons-material/Height";
import DateRangeIcon from "@mui/icons-material/DateRange";
import { SearchFormInputs } from "../searchTypes";
import { TextInput } from "../../../components/form/TextInput";
import { ChipInputField } from "../../../components/form/ChipInputField";
import RangeFilterField from "../../../components/form/RangeFilterField";
import { sizeMaxValue, sizeStep, starsMaxValue, starsStep } from "../initialState";
import { DateRangeFilterField } from "../../../components/form/DateRangeFilterField";

export default function AdvancedSearchForm() {
  const {
    watch,
    formState: { errors },
  } = useFormContext<SearchFormInputs>();

  const userName = watch("advancedSearchFields.userName");
  const organization = watch("advancedSearchFields.organization");

  const userNameError = errors?.advancedSearchFields?.userName?.message;
  const organizationError = errors?.advancedSearchFields?.organization?.message;

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" mb={2}>
        Advanced Search Fields
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextInput
          name="advancedSearchFields.userName"
          label="User name"
          type="search"
          variant="filled"
          fullWidth
          disabled={!!organization}
          rules={{
            minLength: {
              value: 3,
              message: "The user name should be at least 3 characters long.",
            },
          }}
          helperText={
            userNameError
              ? userNameError
              : !!organization
              ? "Either user name or organization can be used, not both."
              : ""
          }
        />

        <TextInput
          name="advancedSearchFields.organization"
          label="Organization"
          type="search"
          variant="filled"
          fullWidth
          disabled={!!userName}
          rules={{
            minLength: {
              value: 3,
              message: "The organization should be at least 3 characters long.",
            },
          }}
          helperText={
            organizationError
              ? organizationError
              : !!userName
              ? "Either user name or organization can be used, not both."
              : ""
          }
        />
      </Stack>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
        <ChipInputField name="advancedSearchFields.language" label="Language" />
        <ChipInputField name="advancedSearchFields.topic" label="Topic" />
      </Stack>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
        <RangeFilterField
          name="advancedSearchFields.stars"
          icon={<StarIcon />}
          label="Stars"
          step={starsStep}
          maxValue={starsMaxValue}
        />

        <RangeFilterField
          name="advancedSearchFields.size"
          icon={<HeightIcon />}
          label="Size"
          step={sizeStep}
          maxValue={sizeMaxValue}
        />
      </Stack>

      <DateRangeFilterField
        name="advancedSearchFields.created"
        label="Created"
        icon={<DateRangeIcon />}
      />
    </Box>
  );
}
