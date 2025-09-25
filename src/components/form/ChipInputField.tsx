import React, { useState } from "react";
import {
  TextField,
  Chip,
  Stack,
  Box,
  Button,
  Typography,
  Collapse,
  Paper,
  FormGroup,
} from "@mui/material";
import { useFormContext, Controller } from "react-hook-form";
import getNestedError from "../../helpers/get-nested-error-helper";

interface ChipInputFieldProps {
  name: string;
  label: string;
  maxVisible?: number;
}

export function ChipInputField({ name, label, maxVisible = 5 }: ChipInputFieldProps) {
  const {
    control,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const chips: string[] = watch(name) || [];

  const [inputValue, setInputValue] = useState("");
  const [showAll, setShowAll] = useState(false);

  const handleAddChip = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const trimmedValue = inputValue.trim();
      if (trimmedValue.length >= 3 && !chips.includes(trimmedValue)) {
        setValue(name, [...chips, trimmedValue], {
          shouldValidate: true,
          shouldDirty: true,
        });
        setInputValue("");
      }
    }
  };

  const handleDelete = (chipToDelete: string) => {
    setValue(
      name,
      chips.filter((c) => c !== chipToDelete),
      {
        shouldValidate: true,
        shouldDirty: true,
      }
    );
  };

  const visibleChips = showAll ? [] : chips.slice(0, maxVisible);
  const hiddenCount = chips.length - maxVisible;

  const fieldError = getNestedError(errors, name);

  return (
    <FormGroup row sx={{ position: "relative", width: { xs: "100%", sm: "50%" } }}>
      <Controller
        name={name}
        control={control}
        defaultValue=""
        rules={{
          minLength: {
            value: 3,
            message: `${label} should be at least 3 characters long.`,
          },
        }}
        render={() => (
          <TextField
            label={label}
            type="search"
            variant="filled"
            fullWidth
            error={!!fieldError}
            helperText={fieldError?.message || ""}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleAddChip}
            placeholder={`Type the ${label.toLowerCase()} and press Enter`}
          />
        )}
      />

      {!showAll && (
        <Stack direction="row" spacing={1} useFlexGap mt={1} flexWrap="wrap" maxWidth="100%">
          {visibleChips.map((label) => (
            <Chip
              key={label}
              label={label}
              onDelete={() => handleDelete(label)}
              sx={{
                "& .MuiChip-deleteIcon": {
                  opacity: 0,
                  transition: "opacity 0.3s",
                },
                "&:hover .MuiChip-deleteIcon": {
                  opacity: 1,
                },
              }}
            />
          ))}
          {hiddenCount > 0 && (
            <Button
              onClick={() => setShowAll(true)}
              sx={{
                alignSelf: "center",
                textTransform: "none",
                fontWeight: "bold",
              }}
            >
              ...{hiddenCount} more
            </Button>
          )}
        </Stack>
      )}

      {showAll && (
        <Collapse
          in={showAll}
          timeout="auto"
          unmountOnExit
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            mt: 1,
            width: 300,
            zIndex: 10,
          }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 2,
              maxHeight: 200,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography variant="subtitle1" mb={1}>
              All {label.toLowerCase()}s
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              {chips.map((label) => (
                <Chip
                  key={label}
                  label={label}
                  onDelete={() => handleDelete(label)}
                  sx={{
                    "& .MuiChip-deleteIcon": {
                      opacity: 0,
                      transition: "opacity 0.3s",
                    },
                    "&:hover .MuiChip-deleteIcon": {
                      opacity: 1,
                    },
                  }}
                />
              ))}
            </Stack>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }} mt={1}>
              <Button size="small" variant="text" onClick={() => setShowAll(false)}>
                Collapse
              </Button>
            </Box>
          </Paper>
        </Collapse>
      )}
    </FormGroup>
  );
}
