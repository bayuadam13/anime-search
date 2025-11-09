import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import { Anime } from '../types/anime';

interface Props {
    anime: Anime;
}

const AnimeCard: React.FC<Props> = ({ anime }) => (
    <Card
        sx={{
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s, box-shadow 0.3s',
            ':hover': { transform: 'translateY(-5px)', boxShadow: '0 6px 20px rgba(0,0,0,0.2)' },
            position: 'relative',
        }}
    >
        <Link to={`/anime/${anime.mal_id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box sx={{ position: 'relative' }}>
                <CardMedia component="img" height={280} image={anime.image_url} alt={anime.title} />
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        width: '100%',
                        background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.7))',
                        color: '#fff',
                        p: 1,
                    }}
                >
                    <Typography variant="subtitle1" noWrap>{anime.title}</Typography>
                    <Typography variant="body2">⭐ {anime.score ?? 'N/A'}</Typography>
                    <Box sx={{ mt: 0.5, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {anime.genres?.map(g => (
                            <Chip key={g.mal_id} label={g.name} size="small" color="primary" />
                        ))}
                    </Box>

                </Box>
            </Box>
        </Link>
    </Card>
);

export default AnimeCard;
