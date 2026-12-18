import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchResumenRest, fetchUsuariosRest } from '../../services/api';

export const cargarUsuarios = createAsyncThunk(
  'usuarios/cargarUsuarios',
  async () => {
    return await fetchUsuariosRest();
  }
);

export const cargarResumen = createAsyncThunk(
  'usuarios/cargarResumen',
  async () => {
    return await fetchResumenRest();
  }
);

const initialState = {
  lista: [],
  resumen: null,
  estado: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.lista = action.payload;
      })
      .addCase(cargarUsuarios.rejected, (state, action) => {
        state.estado = 'failed';
        state.error = action.error.message || 'Error al cargar usuarios';
      })
      .addCase(cargarResumen.fulfilled, (state, action) => {
        state.resumen = action.payload;
      });
  },
});

export default usuariosSlice.reducer;