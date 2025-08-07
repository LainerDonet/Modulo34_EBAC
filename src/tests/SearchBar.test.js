// src/tests/SearchBar.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { configureStore } from '@reduxjs/toolkit';
import SearchBar from '../components/SearchBar/SearchBar';
import searchReducer from '../redux/slices/searchSlice';
import theme from '../styles/theme';

// Mock del thunk fetchSongs
jest.mock('../redux/slices/searchSlice', () => ({
  ...jest.requireActual('../redux/slices/searchSlice'),
  fetchSongs: jest.fn(() => ({ type: 'search/fetchSongs/fulfilled', payload: {} }))
}));

// Store de prueba
const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      search: searchReducer
    },
    preloadedState: {
      search: {
        loading: false,
        error: null,
        results: [],
        searchTerm: '',
        ...initialState.search
      }
    }
  });
};

// Componente wrapper
const SearchBarWrapper = ({ store, children }) => (
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  </Provider>
);

describe('SearchBar Component', () => {
  let store;

  beforeEach(() => {
    store = createTestStore();
  });

  test('renders search input correctly', () => {
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute('type', 'text');
  });

  test('renders search button correctly', () => {
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchButton = screen.getByText('Buscar');
    expect(searchButton).toBeInTheDocument();
    expect(searchButton).toHaveAttribute('type', 'submit');
  });

  test('user can type in the input and value changes', () => {
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    
    fireEvent.change(searchInput, { target: { value: 'Coldplay' } });
    
    expect(searchInput.value).toBe('Coldplay');
  });

  test('search function executes when clicking the search button', async () => {
    const { fetchSongs } = require('../redux/slices/searchSlice');
    
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    const searchButton = screen.getByText('Buscar');
    
    fireEvent.change(searchInput, { target: { value: 'Beatles' } });
    fireEvent.click(searchButton);
    
    await waitFor(() => {
      expect(fetchSongs).toHaveBeenCalledWith('Beatles');
    });
  });

  test('search function executes when pressing Enter', async () => {
    const { fetchSongs } = require('../redux/slices/searchSlice');
    
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    
    fireEvent.change(searchInput, { target: { value: 'Queen' } });
    fireEvent.keyPress(searchInput, { key: 'Enter', code: 'Enter' });
    
    await waitFor(() => {
      expect(fetchSongs).toHaveBeenCalledWith('Queen');
    });
  });

  test('button is disabled when loading', () => {
    const loadingStore = createTestStore({ 
      search: { loading: true, error: null, results: [], searchTerm: '' } 
    });
    
    render(
      <SearchBarWrapper store={loadingStore}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchButton = screen.getByText('Buscando...');
    expect(searchButton).toBeDisabled();
  });

  test('input is disabled when loading', () => {
    const loadingStore = createTestStore({ 
      search: { loading: true, error: null, results: [], searchTerm: '' } 
    });
    
    render(
      <SearchBarWrapper store={loadingStore}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    expect(searchInput).toBeDisabled();
  });

  test('button is disabled with empty search term', () => {
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchButton = screen.getByText('Buscar');
    expect(searchButton).toBeDisabled();
  });

  test('button is enabled with valid search term', () => {
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    const searchButton = screen.getByText('Buscar');
    
    fireEvent.change(searchInput, { target: { value: 'Radiohead' } });
    
    expect(searchButton).not.toBeDisabled();
  });

  test('does not execute search with empty or whitespace-only input', async () => {
    const { fetchSongs } = require('../redux/slices/searchSlice');
    
    render(
      <SearchBarWrapper store={store}>
        <SearchBar />
      </SearchBarWrapper>
    );
    
    const searchInput = screen.getByPlaceholderText('Buscar artista...');
    
    // Test con string vacío
    fireEvent.change(searchInput, { target: { value: '' } });
    fireEvent.keyPress(searchInput, { key: 'Enter', code: 'Enter' });
    
    // Test con solo espacios
    fireEvent.change(searchInput, { target: { value: '   ' } });
    fireEvent.keyPress(searchInput, { key: 'Enter', code: 'Enter' });
    
    await waitFor(() => {
      expect(fetchSongs).not.toHaveBeenCalled();
    });
  });
});