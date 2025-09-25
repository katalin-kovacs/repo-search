import { Card, Typography, Chip, Avatar, Stack, Divider, Link } from "@mui/material";
import { RepoItem } from "../features/search/searchTypes";

type ResultCardProps = {
  repo: RepoItem;
};

export default function SearchResultCard({ repo }: ResultCardProps) {
  return (
    <Card
      elevation={0}
      sx={{ display: "flex", gap: 1, justifyContent: "space-between", bgcolor: "whitesmoke", p: 3 }}
    >
      <Stack spacing={2} width="100%">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems="baseline"
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={2} alignItems="baseline">
            <Typography variant="subtitle1" fontWeight="bold" className="all-caps">
              {repo.repoName}
            </Typography>

            <Link href={repo.repoUrl} underline="hover" target="_blank">
              <Typography variant="body2" color="text.secondary">
                {repo.fullName}
              </Typography>
            </Link>
          </Stack>

          <Stack direction="row" alignItems="center">
            <Typography variant="body2" sx={{ mr: 1 }} color="text.primary">
              {repo.ownerName}
            </Typography>

            <Link href={repo.avatarLink} underline="none" target="_blank">
              <Avatar sx={{ width: 40, height: 40 }} src={repo.avatarURL}></Avatar>
            </Link>
          </Stack>
        </Stack>

        <Divider />

        <Stack spacing={2} direction={{ xs: "column", sm: "row" }} justifyContent="space-between">
          <Stack spacing={2} justifyContent="space-between">
            <Stack>
              <Typography variant="body1">{repo.description}</Typography>
            </Stack>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {repo.languages.map((lang) => (
                <Chip key={lang} label={lang} />
              ))}
            </Stack>
          </Stack>

          <Stack spacing={2} alignItems={{ xs: "flex-start", sm: "flex-end" }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0.5, sm: 2 }}>
              <Typography variant="body1">Stars: {repo.stars}</Typography>
              <Typography variant="body1">Watchers: {repo.watchers}</Typography>
              <Typography variant="body1">Forks: {repo.forks}</Typography>
              <Typography variant="body1">Issues: {repo.issues}</Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Created at: {repo.created_at}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Updated at: {repo.updated_at}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );
}
