import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { fetchAnime } from '../features/searchSlice';
import AnimeCard from '../components/AnimeCard';
import SearchBar from '../components/SearchBar';
import { Box, Typography, Skeleton } from '@mui/material';
import debounce from 'lodash.debounce';

const SearchPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { results, loading, error } = useAppSelector(state => state.search);
  const [query, setQuery] = useState('');

  const debouncedSearch = debounce((q: string) => {
    if (q.trim() !== '') dispatch(fetchAnime(q));
  }, 250);

  useEffect(() => {
    debouncedSearch(query);
    return debouncedSearch.cancel;
  }, [query]);

  return (
    <Box sx={{ p: 3, minHeight: '100vh', background: 'linear-gradient(135deg, #fefefe 0%, #e0f2f1 100%)' }}>
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: 'primary.main' }}>
        Anime Search
      </Typography>

      <SearchBar value={query} onChange={e => setQuery(e.target.value)} />

      {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {loading
          ? Array.from(new Array(8)).map((_, i) => (
              <Box key={i} sx={{ flex: '1 1 calc(25% - 16px)', minWidth: 150 }}>
                <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 3, backgroundColor: '#e0e0e0' }} />
                <Skeleton variant="text" sx={{ mt: 1, backgroundColor: '#e0e0e0' }} />
              </Box>
            ))
          : results.map(anime => (
              <Box key={anime.mal_id} sx={{ flex: '1 1 calc(25% - 16px)', minWidth: 150 }}>
                <AnimeCard anime={anime} />
              </Box>
            ))}
      </Box>

      {!loading && query && results.length === 0 && (
        <Typography sx={{ mt: 6, textAlign: 'center', fontSize: 18, fontStyle: 'italic', color: '#777' }}>
          😢 No results found. Try another keyword!
        </Typography>
      )}
    </Box>
  );
};

export default SearchPage;
