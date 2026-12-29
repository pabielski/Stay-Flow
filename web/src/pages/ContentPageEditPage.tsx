import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { Alert, Box, CircularProgress } from "@mui/material";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { ContentPageForm } from "../features/content/components/ContentPageForm";
import { ContentPageVersionHistory } from "../features/content/components/ContentPageVersionHistory";
import { contentPageTypeLabels } from "../features/content/contentPageTypes";
import { useContentPageVersions } from "../features/content/hooks/useContentPageVersions";
import { useCreateContentPageVersion } from "../features/content/hooks/useCreateContentPageVersion";
import { usePublishContentPage } from "../features/content/hooks/usePublishContentPage";
import type {
  ContentPageType,
  ContentPageVersion,
} from "../features/content/types/contentPage";
import type { ContentPageFormValues } from "../features/content/validation/contentPageSchema";

export function ContentPageEditPage() {
  const navigate = useNavigate();

  const { pageType } = useParams() as { pageType: ContentPageType };
  const [searchParams] = useSearchParams();
  const hotelId = Number(searchParams.get("hotelId")) || null;

  const { versions, isLoading, error } = useContentPageVersions(
    hotelId,
    pageType,
  );
  const createVersion = useCreateContentPageVersion();
  const publishVersion = usePublishContentPage();

  const [versionToPublish, setVersionToPublish] =
    useState<ContentPageVersion | null>(null);

  const goToList = () => navigate("/content");

  const save = (values: ContentPageFormValues) => {
    if (hotelId === null) {
      return;
    }
    createVersion.mutate({ hotelId, pageType, request: values });
  };

  const closePublish = () => {
    setVersionToPublish(null);
    publishVersion.reset();
  };

  const confirmPublish = () => {
    if (versionToPublish === null) {
      return;
    }
    publishVersion.mutate(versionToPublish.id, { onSuccess: closePublish });
  };

  if (hotelId === null) {
    return <Alert severity="error">Nie wybrano hotelu.</Alert>;
  }
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  const latest = versions.length > 0 ? versions[0] : null;
  const currentlyPublished = versions.find((v) => v.isPublished) ?? null;

  const defaultValues: ContentPageFormValues =
    latest !== null
      ? { title: latest.title, content: latest.content }
      : { title: contentPageTypeLabels[pageType], content: "" };

  let publishMessage = "";
  if (versionToPublish !== null) {
    publishMessage = `Wersja ${versionToPublish.version} będzie od teraz widoczna dla gości.`;
    if (currentlyPublished !== null) {
      publishMessage += ` Obecnie obowiązuje wersja ${currentlyPublished.version}.`;
      if (versionToPublish.version < currentlyPublished.version) {
        publishMessage += " To przywrócenie starszej wersji.";
      }
    }
    publishMessage +=
      " Goście, którzy zaakceptowali wcześniejszą wersję, nadal mają zapisaną tę, którą zaakceptowali.";
  }

  return (
    <Box>
      <ContentPageForm
        key={latest?.id ?? "new"}
        title={contentPageTypeLabels[pageType]}
        defaultValues={defaultValues}
        isSaving={createVersion.isPending}
        error={createVersion.error?.message ?? null}
        onSubmit={save}
        onCancel={goToList}
      />

      <Box sx={{ mt: 4 }}>
        <ContentPageVersionHistory
          versions={versions}
          onPublish={setVersionToPublish}
        />
      </Box>

      <ConfirmDialog
        open={versionToPublish !== null}
        title="Publikacja wersji"
        message={publishMessage}
        confirmLabel="Opublikuj"
        confirmColor="success"
        onConfirm={confirmPublish}
        onClose={closePublish}
        isPending={publishVersion.isPending}
        error={publishVersion.error?.message ?? null}
      />
    </Box>
  );
}
