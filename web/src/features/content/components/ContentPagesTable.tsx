import {
  Alert,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import { RowActionButton } from "../../../components/RowActionButton";
import { formatDateTime } from "../../../lib/dates";
import { contentPageTypeLabels } from "../contentPageTypes";
import type { ContentPageSummary } from "../types/contentPage";

type ContentPagesTableProps = {
  pages: ContentPageSummary[];
  isLoading: boolean;
  error: string | null;
  onOpen: (page: ContentPageSummary) => void;
};

export function ContentPagesTable({
  pages,
  isLoading,
  error,
  onOpen,
}: ContentPagesTableProps) {
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Strona</TableCell>
            <TableCell>Obowiązuje</TableCell>
            <TableCell>Nowsza wersja</TableCell>
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pages.map((page) => {
            const hasAnyVersion =
              page.published !== null || page.draft !== null;

            return (
              <TableRow key={page.pageType}>
                <TableCell>
                  <Typography sx={{ fontWeight: 500 }}>
                    {contentPageTypeLabels[page.pageType]}
                  </Typography>
                </TableCell>

                <TableCell>
                  {page.published !== null ? (
                    <Stack spacing={0.25}>
                      <Typography>{page.published.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Wersja {page.published.version}
                        {page.published.publishedAt !== null &&
                          ` · od ${formatDateTime(page.published.publishedAt)}`}
                      </Typography>
                    </Stack>
                  ) : (
                    <Chip
                      label="Nic nie opublikowano"
                      size="small"
                      color="warning"
                    />
                  )}
                </TableCell>

                <TableCell>
                  {page.draft !== null ? (
                    <Chip
                      label={`Wersja ${page.draft.version} – nieopublikowana`}
                      size="small"
                      color="info"
                      variant="outlined"
                    />
                  ) : (
                    "—"
                  )}
                </TableCell>

                <TableCell align="right">
                  <RowActionButton
                    startIcon={hasAnyVersion ? <EditIcon /> : <AddIcon />}
                    aria-label={`${hasAnyVersion ? "Edytuj" : "Utwórz"}: ${contentPageTypeLabels[page.pageType]}`}
                    onClick={() => onOpen(page)}
                  >
                    {hasAnyVersion ? "Edytuj" : "Utwórz"}
                  </RowActionButton>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
