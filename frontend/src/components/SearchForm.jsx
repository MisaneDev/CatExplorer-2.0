import React, { useState, useContext } from 'react';
import { 
    Box, Button, TextField, InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { CatContext } from '../contexts/CatContext';


export default function SearchForm() {
    const { fetchCats, state, dataSource, user } = useContext(CatContext); 
    const { loading } = state;
    const [q, setQ] = useState(''); 
    
    function handleSearch(e) {
        e.preventDefault();
        
        if (dataSource === 'db') {
            if (!user) {
                alert('Faça login para buscar dados do seu Banco de Dados!');
                return;
            }
            fetchCats(q); 
        } else {
            fetchCats(q);
        }
    }

    return (
        <Box sx={{ mb: 3, width: { xs: '100%', sm: 'auto' } }}>
            
            <Box 
                component="form" 
                onSubmit={handleSearch} 
                sx={{ 
                    display: 'flex', 
                    gap: 2, 
                    alignItems: 'center',
                    flexDirection: { xs: 'column', sm: 'row' } // Empilha no mobile
                }}
            >
                <TextField
                    label={dataSource === 'db' ? 'Buscar Gato por Nome/Raça no DB' : 'Buscar Raça na API Externa'}
                    variant="outlined"
                    size="small" 
                    sx={{ width: { xs: '100%', sm: 350 } }} 
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    disabled={loading} 
                    
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />
                
                <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    disabled={loading}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                >
                    {loading ? 'Buscando...' : 'Buscar Dados'}
                </Button>
                
            </Box>

        </Box>
    );
}