// src/tests/SearchResults.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { configureStore } from '@reduxjs/toolkit';
import SearchResults from '../components/SearchResults/SearchResults';
import libraryReducer from '../redux/slices/librarySlice';
import theme from '../styles/theme';

// Mock de dispatch
const mockDispatch = jest.fn();
jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => mockDispatch
}));

// Store de prueba
const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      library: libraryReducer
    },
    preloadedState: {
      library: [],
      ...initialState
    }
  });
};

// Datos simulados
const mockAlbums = [
  {
    idAlbum: '1',
    strAlbum: 'Abbey Road',
    strArtist: 'The Beatles',
    strAlbumThumb: 'https://example.com/abbey-road.jpg',
    intYearReleased: '1969'
  },
  {
    idAlbum: '2',
    strAlbum: 'Dark Side of the Moon',
    strArtist: 'Pink Floyd',
    strAlbumThumb: 'https://example.com/dark-side.jpg',
    intYearReleased: '1973'
  }
];

// Componente wrapper
const SearchResultsWrapper = ({ store, children }) => (
  <Provider store={store}>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </BrowserRouter>
  </Provider>
);

describe('SearchResults Component', () => {
  let store;

  beforeEach(() => {
    store = createTestStore();
    mockDispatch.mockClear();
  });

  test('renders loading state correctly', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={true}
          error={null}
          searchTerm=""
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    expect(screen.getByText('Cargando resultados...')).toBeInTheDocument();
  });

  test('renders error state correctly with retry button', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={false}
          error="Error de conexión"
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    expect(screen.getByText(/Ocurrió un error al buscar los álbumes: Error de conexión/)).toBeInTheDocument();
    expect(screen.getByText('Reintentar')).toBeInTheDocument();
  });

  test('renders no results message when albums array is empty', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={false}
          error={null}
          searchTerm="NoResults"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    expect(screen.getByText('No se encontraron álbumes para "NoResults"')).toBeInTheDocument();
  });

  test('renders default message when no search term is provided', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={false}
          error={null}
          searchTerm=""
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    expect(screen.getByText('Busca un artista para ver sus álbumes')).toBeInTheDocument();
  });

  test('renders static songs correctly', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={false}
          error={null}
          searchTerm=""
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    // Verificar que las canciones estáticas se muestran
    expect(screen.getByText('Heterocomía')).toBeInTheDocument();
    expect(screen.getByText('Belinda')).toBeInTheDocument();
    expect(screen.getByText('Ma Meilleure Ennemie')).toBeInTheDocument();
    expect(screen.getByText('Stromae y Pomme')).toBeInTheDocument();
    expect(screen.getByText('Not like us')).toBeInTheDocument();
    expect(screen.getByText('Kendrick Lamar')).toBeInTheDocument();
  });

  test('renders album results correctly', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={mockAlbums}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    // Verificar título de resultados
    expect(screen.getByText('Álbumes encontrados (2)')).toBeInTheDocument();
    
    // Verificar que cada álbum se muestra correctamente
    expect(screen.getByText('Abbey Road')).toBeInTheDocument();
    expect(screen.getByText('The Beatles')).toBeInTheDocument();
    expect(screen.getByText('1969')).toBeInTheDocument();
    
    expect(screen.getByText('Dark Side of the Moon')).toBeInTheDocument();
    expect(screen.getByText('Pink Floyd')).toBeInTheDocument();
    expect(screen.getByText('1973')).toBeInTheDocument();
  });

  test('album images have correct src and alt attributes', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={mockAlbums}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    const abbeyRoadImage = screen.getByAltText('Abbey Road');
    const darkSideImage = screen.getByAltText('Dark Side of the Moon');
    
    expect(abbeyRoadImage).toHaveAttribute('src', 'https://example.com/abbey-road.jpg');
    expect(darkSideImage).toHaveAttribute('src', 'https://example.com/dark-side.jpg');
  });

  test('add to library button executes function when clicked', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={mockAlbums}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    const addButtons = screen.getAllByText('Añadir a biblioteca');
    
    fireEvent.click(addButtons[0]);
    
    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: expect.stringContaining('addSong'),
        payload: mockAlbums[0]
      })
    );
  });

  test('shows "Ya en biblioteca" for albums already in library', () => {
    const libraryWithAlbum = [mockAlbums[0]];
    
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={mockAlbums}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={libraryWithAlbum}
        />
      </SearchResultsWrapper>
    );
    
    // El primer álbum debe mostrar "Ya en biblioteca"
    expect(screen.getByText('Ya en biblioteca')).toBeInTheDocument();
    // El segundo álbum debe mostrar "Añadir a biblioteca"
    expect(screen.getByText('Añadir a biblioteca')).toBeInTheDocument();
  });

  test('retry button executes search function when clicked', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={[]}
          loading={false}
          error="Error de conexión"
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    const retryButton = screen.getByText('Reintentar');
    fireEvent.click(retryButton);
    
    // Verificar que se dispatch la acción de búsqueda
    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: expect.stringContaining('fetchSongs')
      })
    );
  });

  test('album cards are clickable links to album detail', () => {
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={mockAlbums}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    // Verificar que los links tienen la ruta correcta usando role y name
    const albumLink = screen.getByRole('link', { name: /Abbey Road.*The Beatles.*1969/i });
    expect(albumLink).toHaveAttribute('href', '/album/1');
    
    const darkSideLink = screen.getByRole('link', { name: /Dark Side of the Moon.*Pink Floyd.*1973/i });
    expect(darkSideLink).toHaveAttribute('href', '/album/2');
  });

  test('handles missing album thumb with default image', () => {
    const albumWithoutThumb = [{
      ...mockAlbums[0],
      strAlbumThumb: null
    }];
    
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={albumWithoutThumb}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    const albumImage = screen.getByAltText('Abbey Road');
    expect(albumImage).toHaveAttribute('src', '/img/default-album.png');
  });

  test('handles missing year with "Año desconocido"', () => {
    const albumWithoutYear = [{
      ...mockAlbums[0],
      intYearReleased: null
    }];
    
    render(
      <SearchResultsWrapper store={store}>
        <SearchResults 
          albums={albumWithoutYear}
          loading={false}
          error={null}
          searchTerm="Beatles"
          library={[]}
        />
      </SearchResultsWrapper>
    );
    
    expect(screen.getByText('Año desconocido')).toBeInTheDocument();
  });
});