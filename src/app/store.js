import { configureStore } from '@reduxjs/toolkit';
import usuariosReducer from '../features/usuarios/usuariosSlice';
import librosReducer from '../features/libros/librosSlice';

export const rootReducer = {
  usuarios: usuariosReducer,
  libros: librosReducer,
};

export function crearStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}

export const store = crearStore();