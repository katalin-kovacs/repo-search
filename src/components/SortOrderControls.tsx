import { Box, RadioGroup, FormControlLabel, FormLabel, Radio } from "@mui/material";
import { OrderBy, SortBy } from "../features/search/searchTypes";

interface SortOrderControlsProps {
  sort: SortBy | undefined;
  order: OrderBy | undefined;
  onSortChange: (sort: SortBy) => void;
  onOrderChange: (order: OrderBy) => void;
}

export default function SortOrderControls({
  sort,
  order,
  onSortChange,
  onOrderChange,
}: SortOrderControlsProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <FormLabel>Sort by:</FormLabel>
      <RadioGroup
        row
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortBy)}
        name="sort-by"
      >
        <FormControlLabel value="default" control={<Radio />} label="Default" />
        <FormControlLabel value="stars" control={<Radio />} label="Stars" />
        <FormControlLabel value="forks" control={<Radio />} label="Forks" />
      </RadioGroup>

      <FormLabel sx={{ ml: 2 }}>Order by:</FormLabel>
      <RadioGroup
        row
        value={order}
        onChange={(e) => onOrderChange(e.target.value as OrderBy)}
        name="order-by"
      >
        <FormControlLabel value="desc" control={<Radio />} label="Descending" />
        <FormControlLabel value="asc" control={<Radio />} label="Ascending" />
      </RadioGroup>
    </Box>
  );
}
