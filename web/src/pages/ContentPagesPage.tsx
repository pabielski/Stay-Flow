import { useState } from "react";
import { useNavigate } from "react-router";
import { Box, MenuItem, TextField, Typography } from "@mui/material";
import { useAuth } from "../features/auth/hooks/useAuth";
import { ContentPagesTable } from "../features/content/components/ContentPagesTable";
import { useContentPages } from "../features/content/hooks/useContentPages";
import { useHotels } from "../features/hotels/hooks/useHotels";

export function ContentPagesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { hotels } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(
    user?.hotelId ?? null,
  );
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  const { pages, isLoading, error } = useContentPages(hotelId);

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
        Treści dla gości
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Teksty widoczne dla gości w portalu i przy odprawie online. Każda zmiana
        tworzy nową wersję, a goście widzą tylko wersję opublikowaną.
      </Typography>

      {hotels.length > 1 && (
        <TextField
          select
          label="Hotel"
          value={hotelId ?? ""}
          onChange={(e) => setSelectedHotelId(Number(e.target.value))}
          sx={{ minWidth: 240, mb: 2 }}
        >
          {hotels.map((hotel) => (
            <MenuItem key={hotel.id} value={hotel.id}>
              {hotel.name}
            </MenuItem>
          ))}
        </TextField>
      )}

      <ContentPagesTable
        pages={pages}
        isLoading={isLoading}
        error={error}
        onOpen={(page) =>
          navigate(`/content/${page.pageType}?hotelId=${hotelId}`)
        }
      />
    </Box>
  );
}
