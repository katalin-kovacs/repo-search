import { Button, Stack, Typography } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { setPage, setShowAll } from "../features/search/searchSlice";
import { useAppSelector } from "../hooks/useAppSelector";
import { fetchRepos } from "../features/search/searchThunks";

export default function Paginator() {
  const dispatch = useAppDispatch();
  const { searchResult } = useAppSelector((state) => state.search);

  const handlePageChange = (next: boolean) => {
    next
      ? dispatch(setPage(Math.max(1, searchResult.currentPage + 1)))
      : dispatch(setPage(Math.max(1, searchResult.currentPage - 1)));
    dispatch(fetchRepos());
  };

  return (
    <>
      {!searchResult.showAll && (
        <Button variant="outlined" size="small" onClick={() => dispatch(setShowAll(true))}>
          Show all search results
        </Button>
      )}

      {searchResult.showAll && (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1} justifyContent="space-between">
          <Button variant="outlined" size="small" onClick={() => dispatch(setShowAll(false))}>
            Show less search results
          </Button>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1} alignItems="center">
            <Typography variant="body2" color="text.secondary">
              Current page: {searchResult.currentPage} of{" "}
              {Math.ceil(searchResult.totalCount / searchResult.perPage)}
            </Typography>

            <Stack direction="row">
              <Button
                variant="outlined"
                size="small"
                startIcon={<ArrowBackIosNewIcon />}
                sx={{ mr: 1, minWidth: 70 }}
                disabled={searchResult.currentPage === 1}
                onClick={() => handlePageChange(false)}
              >
                Previous
              </Button>
              <Button
                variant="outlined"
                size="small"
                endIcon={<ArrowForwardIosIcon />}
                sx={{ minWidth: 70 }}
                disabled={searchResult.currentPage === searchResult.totalCount}
                onClick={() => handlePageChange(true)}
              >
                Next
              </Button>
            </Stack>
          </Stack>
        </Stack>
      )}
    </>
  );
}
