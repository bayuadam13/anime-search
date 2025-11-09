import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface Props {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <TextField
    fullWidth
    label="Search anime..."
    variant="outlined"
    value={value}
    onChange={onChange}
    sx={{
      mb: 3,
      backgroundColor: '#fff',
      borderRadius: 2,
      '& .MuiOutlinedInput-root': { borderRadius: 2 },
    }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon color="primary" />
        </InputAdornment>
      ),
    }}
  />
);

export default SearchBar;
