import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../hooks';
import { Box, Typography, Button, Chip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Genre } from '../types/anime';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const anime = useAppSelector(state =>
    state.search.results.find(a => a.mal_id === Number(id))
  );

  const [genres, setGenres] = useState<Genre[]>([]);

  // Fetch detail to ensure genres exist
  useEffect(() => {
    if (!anime) return;

    const fetchDetail = async () => {
      try {
        const res = await fetch(`https://api.jikan.moe/v4/anime/${anime.mal_id}`);
        const data = await res.json();
        setGenres(data.data.genres || []);
      } catch (err) {
        console.error('Failed to fetch anime detail:', err);
        setGenres([]);
      }
    };

    fetchDetail();
  }, [anime]);

  if (!anime)
    return (
      <Box
        sx={{
          p: 3,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '80vh',
        }}
      >
        <Typography variant="h6" sx={{ color: '#777', fontStyle: 'italic' }}>
          😢 Anime not found.
        </Typography>
      </Box>
    );

  return (
    <Box
      sx={{
        p: 3,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 4,
        justifyContent: 'center',
        alignItems: 'flex-start',
        background:
          theme.palette.mode === 'light'
            ? 'linear-gradient(135deg, #fefefe 0%, #e0f2f1 100%)'
            : 'linear-gradient(135deg, #1e1e2f 0%, #2c2c3f 100%)',
        minHeight: '100vh',
      }}
    >
      <Box
        component="img"
        src={anime.image_url}
        alt={anime.title}
        sx={{
          width: { xs: '100%', md: 400 },
          borderRadius: 3,
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          flexShrink: 0,
        }}
      />

      <Box sx={{ maxWidth: 600 }}>
        <Button
          component={Link}
          to="/"
          variant="contained"
          color="primary"
          sx={{
            mb: 3,
            textTransform: 'none',
            transition: '0.3s',
            ':hover': { transform: 'translateY(-2px)', boxShadow: '0 6px 12px rgba(0,0,0,0.2)' },
          }}
        >
          ← Back
        </Button>

        <Typography
          variant="h3"
          sx={{ fontWeight: 700, mb: 2, color: theme.palette.primary.main }}
        >
          {anime.title}
        </Typography>

        <Typography sx={{ color: theme.palette.text.secondary, lineHeight: 1.7, mb: 2 }}>
          {anime.synopsis || 'No synopsis available.'}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {genres.length > 0 ? (
            genres.map(g => <Chip key={g.mal_id} label={g.name} size="small" color="primary" />)
          ) : (
            <Typography variant="body2" sx={{ color: '#777' }}>
              No genres available
            </Typography>
          )}
        </Box>

        <Typography sx={{ mt: 2 }}>⭐ {anime.score ?? 'N/A'}</Typography>
      </Box>
    </Box>
  );
};

export default DetailPage;
