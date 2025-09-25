import { Box, Typography, Divider, Stack } from "@mui/material";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { OrderBy, SortBy } from "../searchTypes";
import { setOrder, setSort } from "../searchSlice";
import { fetchRepos } from "../searchThunks";
import Loader from "../../../components/Loader";
import SortOrderControls from "../../../components/SortOrderControls";
import SearchResultCard from "../../../components/SearchResultCard";
import Paginator from "../../../components/Paginator";

export default function SearchResults() {
  const dispatch = useAppDispatch();
  const { searchResult } = useAppSelector((state) => state.search);

  const paginatedRepos = searchResult.results.slice(0, searchResult.perPage);

  const handleOrderChange = (order: OrderBy) => {
    dispatch(setOrder(order));
    dispatch(fetchRepos());
  };

  const handleSortChange = (sortBy: SortBy) => {
    dispatch(setSort(sortBy));
    dispatch(fetchRepos());
  };

  return (
    <Box mt={5} mb={3}>
      <Typography className="all-caps" variant="body1" fontWeight="bold">
        Search results
      </Typography>

      {!searchResult.loading &&
        !searchResult.error &&
        !searchResult.notification &&
        searchResult.results.length === 0 && (
          <Typography mt={2}>Results will be shown here.</Typography>
        )}

      {searchResult.loading && <Loader />}

      {!searchResult.loading &&
        !searchResult.error &&
        !searchResult.notification &&
        searchResult.results.length > 0 && (
          <>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <SortOrderControls
                sort={searchResult.sort}
                order={searchResult.order}
                onSortChange={handleSortChange}
                onOrderChange={handleOrderChange}
              />

              <Typography variant="body2" fontWeight="bold">
                Total results: {searchResult.totalCount}
              </Typography>
            </Box>

            <Stack spacing={2}>
              {paginatedRepos.map((repo) => (
                <SearchResultCard repo={repo} key={repo.id} />
              ))}
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Paginator />
          </>
        )}

      {searchResult.notification && <p>{searchResult.notification}</p>}
      {searchResult.error && <p>{searchResult.error}</p>}
    </Box>
  );
}
