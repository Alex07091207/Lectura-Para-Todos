import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchGenerosGraphQL,
  fetchLibrosPorGeneroGraphQL,
} from '../../services/api';

export const cargarGeneros = createAsyncThunk(
  'libros/cargarGeneros',
  async () => {
    return await fetchGenerosGraphQL();
  }
);

export const cargarLibrosPorGenero = createAsyncThunk(
  'libros/cargarLibrosPorGenero',
  async (genero) => {
    return await fetchLibrosPorGeneroGraphQL(genero);
  }
);

const initialState = {
  generos: [],
  generoSeleccionado: 'Ficción',
  lista: [],
  estado: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const librosSlice = createSlice({
  name: 'libros',
  initialState,
  reducers: {
    seleccionarGenero: (state, action) => {
      state.generoSeleccionado = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarGeneros.fulfilled, (state, action) => {
        state.generos = action.payload;
      })
      .addCase(cargarLibrosPorGenero.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(cargarLibrosPorGenero.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.lista = action.payload;
      })
      .addCase(cargarLibrosPorGenero.rejected, (state, action) => {
        state.estado = 'failed';
        state.error = action.error.message || 'Error al cargar libros';
      });
  },
});

export const { seleccionarGenero } = librosSlice.actions;
export default librosSlice.reducer;