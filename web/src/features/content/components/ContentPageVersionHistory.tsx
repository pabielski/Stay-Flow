import { useState } from "react";
import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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
import PublishOutlinedIcon from "@mui/icons-material/PublishOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { RowActionButton } from "../../../components/RowActionButton";
import { formatDateTime } from "../../../lib/dates";
import type { ContentPageVersion } from "../types/contentPage";

type ChipColor = "success" | "info" | "default";

function getVersionStatus(version: ContentPageVersion): {
  label: string;
  color: ChipColor;
} {
  if (version.isPublished) {
    return { label: "Obowiązuje", color: "success" };
  }
  if (version.publishedAt !== null) {
    return { label: "Wcześniej obowiązywała", color: "default" };
  }
  return { label: "Nieopublikowana", color: "info" };
}

type ContentPageVersionHistoryProps = {
  versions: ContentPageVersion[];
  onPublish: (version: ContentPageVersion) => void;
};

export function ContentPageVersionHistory({
  versions,
  onPublish,
}: ContentPageVersionHistoryProps) {
  const [previewVersion, setPreviewVersion] =
    useState<ContentPageVersion | null>(null);

  return (
    <>
      <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
        Historia wersji
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Wersja</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Utworzona</TableCell>
              <TableCell>Opublikowana</TableCell>
              <TableCell align="right">Akcje</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {versions.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Ta strona nie ma jeszcze żadnej wersji.
                </TableCell>
              </TableRow>
            )}

            {versions.map((version) => {
              const status = getVersionStatus(version);

              return (
                <TableRow key={version.id}>
                  <TableCell>{version.version}</TableCell>
                  <TableCell>
                    <Chip
                      label={status.label}
                      color={status.color}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{formatDateTime(version.createdAt)}</TableCell>
                  <TableCell>
                    {version.publishedAt !== null
                      ? formatDateTime(version.publishedAt)
                      : "—"}
                  </TableCell>
                  <TableCell align="right">
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ justifyContent: "flex-end" }}
                    >
                      <RowActionButton
                        startIcon={<VisibilityOutlinedIcon />}
                        aria-label={`Podgląd wersji ${version.version}`}
                        onClick={() => setPreviewVersion(version)}
                      >
                        Podgląd
                      </RowActionButton>
                      {!version.isPublished && (
                        <RowActionButton
                          color="success"
                          startIcon={<PublishOutlinedIcon />}
                          aria-label={`Opublikuj wersję ${version.version}`}
                          onClick={() => onPublish(version)}
                        >
                          Opublikuj
                        </RowActionButton>
                      )}
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {previewVersion !== null && (
        <Dialog
          open
          onClose={() => setPreviewVersion(null)}
          fullWidth
          maxWidth="md"
        >
          <DialogTitle>
            {previewVersion.title} (wersja {previewVersion.version})
          </DialogTitle>
          <DialogContent dividers>
            <Typography sx={{ whiteSpace: "pre-line" }}>
              {previewVersion.content}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPreviewVersion(null)}>Zamknij</Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
}
