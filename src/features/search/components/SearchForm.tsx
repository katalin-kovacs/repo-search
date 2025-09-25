import { Box, Button, Divider, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DeleteIcon from "@mui/icons-material/Delete";
import { useForm, FormProvider } from "react-hook-form";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { SearchFormInputs } from "../searchTypes";
import { searchFormInputsInitialState } from "../initialState";
import { resetSearch, setSearchParams } from "../searchSlice";
import { fetchRepos } from "../searchThunks";
import { TextInput } from "../../../components/form/TextInput";
import { CheckboxGroup } from "../../../components/form/CheckboxGroup";
import { validateAtLeastOneChecked } from "../../../helpers/validation-helper";
import AdvancedSearchForm from "./AdvancedSearchForm";
import { ModeSwitch } from "../../../components/form/ModeSwitch";

export default function SearchForm() {
  const dispatch = useAppDispatch();
  const methods = useForm<SearchFormInputs>({ defaultValues: searchFormInputsInitialState });
  const { reset, watch, handleSubmit } = methods;

  const searchIn = watch("searchIn");

  const onSubmit = (data: SearchFormInputs) => {
    dispatch(setSearchParams(data));
    dispatch(fetchRepos());
  };

  const handleReset = () => {
    dispatch(resetSearch());
    reset(searchFormInputsInitialState);
  };

  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        sx={{ padding: 3, bgcolor: "whitesmoke" }}
        autoComplete="off"
        onSubmit={handleSubmit(onSubmit)}
      >
        <TextInput
          name="query"
          label="Search by"
          type="search"
          variant="filled"
          fullWidth={true}
          rules={{
            required: "A search query is required.",
            minLength: {
              value: 3,
              message: "The query should be at least 3 characters long.",
            },
          }}
        />

        <CheckboxGroup
          variant="standard"
          sx={{ mt: 2 }}
          error={validateAtLeastOneChecked(searchIn) !== true}
          legend="Search in"
          fields={[
            { name: "searchIn.name", label: "Name" },
            { name: "searchIn.description", label: "Description" },
            { name: "searchIn.readme", label: "Readme" },
          ]}
          errorMessage={
            validateAtLeastOneChecked(searchIn) !== true
              ? validateAtLeastOneChecked(searchIn)
              : undefined
          }
        />

        <Divider sx={{ marginY: 3 }} />

        {watch("advancedSearch") && (
          <Box>
            <AdvancedSearchForm />
            <Divider sx={{ marginY: 3 }} />
          </Box>
        )}

        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Stack direction="row" spacing={2} sx={{ marginBottom: 2 }}>
            <Button variant="contained" startIcon={<SearchIcon />} type="submit">
              Search
            </Button>

            <Button
              variant="outlined"
              startIcon={<DeleteIcon />}
              type="reset"
              onClick={() => handleReset()}
            >
              Reset
            </Button>
          </Stack>

          <ModeSwitch name="advancedSearch" label="Advanced search" />
        </Stack>
      </Box>
    </FormProvider>
  );
}
