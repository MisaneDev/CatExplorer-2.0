import React, { useContext } from 'react';
import { 
    Container, Typography, Box, Grid, Alert,
    Button, Stack, Chip, CircularProgress 
} from '@mui/material'; 
import SearchForm from './components/SearchForm'; 
import CatCard from './components/CatCard';
import { CatContext } from './contexts/CatContext';
import Login from './components/Login';
import AddCatButton from './components/AddCatButton'; 


export default function App() {
  const { 
    user, logout, state, 
    dataSource, setDataSource 
  } = useContext(CatContext); 
  
  const { breeds, loading, error, lastQuery } = state; 
  
  // Lógica de toggle da fonte de dados
  const handleDataSourceToggle = (source) => {
    setDataSource(source);
    
  };

  // GATE DE LOGIN:
  if (!user) {
    return <Login />; 
  }
  
  return (
    <Container maxWidth="xl" sx={{ py: 4, minHeight: '100vh', bgcolor: '#ffffff' }}>

      <Box 
        textAlign="center" 
        mb={2} 
        pt={2}
        sx={{ borderBottom: '2px solid #f0f0f0' }}
      >
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#3f51b5' }}>
          🐱 Cat Explorer 2.0
        </Typography>
       <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
          Bem Vindo: **{user.email}**
       </Typography> 
      </Box>

      <Box 
        display="flex" 
        sx={{ flexDirection: { xs: 'column', sm: 'row' } }} 
        alignItems={{ xs: 'center', sm: 'flex-start' }} 
        justifyContent="space-between" 
        mb={5}
        mt={4}
        gap={3} 
      >
        
        <SearchForm /> 

        <Stack 
          direction="row" 
          spacing={2} 
          alignItems="center"
          sx={{ flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'flex-start' } }} 
        >
          <Chip 
            label="API Externa" 
            onClick={() => handleDataSourceToggle('external')}
            color={dataSource === 'external' ? 'secondary' : 'default'}
            variant={dataSource === 'external' ? 'filled' : 'outlined'}
            disabled={loading}
          />
          <Chip 
            label="API Própria" 
            onClick={() => handleDataSourceToggle('db')}
            color={dataSource === 'db' ? 'secondary' : 'default'}
            variant={dataSource === 'db' ? 'filled' : 'outlined'}
            disabled={loading}
          />

          {dataSource === 'db' && (
              <AddCatButton />
          )}
          
          <Button 
            variant="outlined" 
            color="error" 
            onClick={logout} 
            // Removido ml:2 para o alinhamento ficar mais natural
            disabled={loading}
            sx={{ ml: { sm: 2 } }} // Adiciona margem apenas no desktop/tablet
          >
            Sair
          </Button>
        </Stack>
      </Box>

      <Typography variant="h4" component="h2" gutterBottom sx={{ mt: 4, mb: 2 }}>
        {dataSource === 'db' ? 'Gatos Salvos (API Própria)' : 'Gatos da API Externa'}
        {lastQuery && `: "${lastQuery}"`}
      </Typography>

      <Box mt={4} mb={5}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        
        {loading ? (
          <Box align="center" sx={{ mt: 5 }}>
            <CircularProgress />
            <Typography variant="h6" sx={{ mt: 2 }}>Carregando...</Typography>
          </Box>
        ) : breeds.length === 0 && !error ? (
          <Typography align="center" color="text.secondary" variant="h6" sx={{ mt: 5 }}>
            Nenhum resultado para exibir. Tente buscar na API ou inserir um gato.
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {breeds.map((b) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={b.id || b.name}>
                <CatCard breed={b} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Box sx={{ py: 2, borderTop: '1px solid #eee', textAlign: 'center', mt: 10 }}>
          <Typography variant="caption" color="text.disabled">
              Projeto Web Fullstack - UTFPR
          </Typography>
      </Box>
    </Container>
  );
}