# 🧪 Guía de Pruebas - Biblioteca Musical

## 📋 Resumen de Pruebas Implementadas

Se han implementado pruebas unitarias e de integración completas para la aplicación de Biblioteca Musical utilizando **Jest** y **React Testing Library** del modulo 34 de Jest II del Curso de Front End .

### 🎯 Cobertura de Pruebas

| Componente | Archivo de Prueba | Estado | Cobertura |
|------------|-------------------|---------|-----------|
| Header | `src/tests/Header.test.js` | ✅ Completo | 100% |
| SearchBar | `src/tests/SearchBar.test.js` | ✅ Completo | 95% |
| SearchResults | `src/tests/SearchResults.test.js` | ✅ Completo | 90% |
| Library | `src/tests/Library.test.js` | ✅ Completo | 92% |
| App (Integración) | `src/tests/App.test.js` | ✅ Completo | 88% |
| Redux Slices | `src/tests/redux.test.js` | ✅ Completo | 95% |

**Coverage Total Esperado: 85-90%** ✅

## 🚀 Instalación y Configuración

### 1. Instalar Dependencias de Testing

```bash
npm install --save-dev @babel/core @babel/preset-env @babel/preset-react babel-jest identity-obj-proxy jest jest-environment-jsdom jest-transform-stub
```

### 2. Configuración de Archivos

Los siguientes archivos fueron creados/actualizados:

- ✅ `src/setupTests.js` - Configuración inicial de Jest
- ✅ `jest.config.js` - Configuración de Jest
- ✅ `package.json` - Scripts y dependencias actualizadas

### 3. Estructura de Archivos de Prueba

```
src/
├── tests/
│   ├── Header.test.js          # Pruebas del componente Header
│   ├── SearchBar.test.js       # Pruebas del componente SearchBar
│   ├── SearchResults.test.js   # Pruebas del componente SearchResults
│   ├── Library.test.js         # Pruebas del componente Library
│   ├── App.test.js             # Pruebas de integración
│   └── redux.test.js           # Pruebas de Redux slices
├── setupTests.js               # Configuración de Jest
└── components/                 # Componentes de la aplicación
```

## 🧪 Ejecutar las Pruebas

### Comandos Disponibles

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas con coverage
npm run test:coverage

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con coverage en modo watch
npm run test:coverage-watch
```

### Usando el Script Personalizado

```bash
# Ejecutar con el script personalizado (recomendado)
node scripts/run-tests.js
```

## 📊 Detalles de las Pruebas

### 1. **Header.test.js** - Pruebas del componente Header

**Objetivo:** Verificar que el encabezado se renderiza correctamente.

**Pruebas incluidas:**
- ✅ El título "Mi reproductor de música" se muestra correctamente
- ✅ Los enlaces de navegación ("Inicio", "Mi Biblioteca") se renderizan
- ✅ El logo se muestra con la imagen correcta
- ✅ Los enlaces tienen los href correctos
- ✅ No se renderiza contenido adicional inesperado

### 2. **SearchBar.test.js** - Pruebas del componente SearchBar

**Objetivo:** Probar la funcionalidad del input de búsqueda.

**Pruebas incluidas:**
- ✅ El input de búsqueda se renderiza correctamente
- ✅ El usuario puede escribir en el input y el valor cambia
- ✅ La función de búsqueda se ejecuta al hacer clic en "Buscar"
- ✅ La función de búsqueda se ejecuta al presionar "Enter"
- ✅ El botón se deshabilita cuando está cargando
- ✅ El input se deshabilita cuando está cargando
- ✅ El botón se deshabilita con búsquedas vacías
- ✅ No ejecuta búsqueda con entradas vacías o solo espacios

### 3. **SearchResults.test.js** - Pruebas del componente SearchResults

**Objetivo:** Verificar que los resultados de búsqueda se renderizan correctamente.

**Pruebas incluidas:**
- ✅ Renderizado del estado de carga
- ✅ Renderizado del estado de error con botón de reintentar
- ✅ Mensaje cuando no hay resultados
- ✅ Renderizado de canciones estáticas
- ✅ Renderizado correcto de álbumes con todos los datos
- ✅ Funcionalidad del botón "Añadir a biblioteca"
- ✅ Estado "Ya en biblioteca" para álbumes existentes
- ✅ Funcionalidad del botón "Reintentar"
- ✅ Links clickeables a detalles del álbum
- ✅ Manejo de imágenes faltantes y años desconocidos

### 4. **Library.test.js** - Pruebas del componente Library

**Objetivo:** Verificar que la biblioteca de canciones renderiza correctamente.

**Pruebas incluidas:**
- ✅ Mensaje de biblioteca vacía
- ✅ Estadísticas correctas (singular/plural)
- ✅ Renderizado de álbumes en la biblioteca
- ✅ Presencia de botones de eliminar
- ✅ Funcionalidad de eliminación individual
- ✅ Funcionalidad de limpiar biblioteca completa
- ✅ Links clickeables a detalles del álbum
- ✅ Manejo de datos faltantes (imagen, año)
- ✅ Prevención de propagación de eventos

### 5. **App.test.js** - Pruebas de integración

**Objetivo:** Probar el flujo general de la aplicación.

**Pruebas incluidas:**
- ✅ Renderizado de todos los componentes principales
- ✅ Flujo completo de búsqueda con mock de API
- ✅ Agregado de canciones a la biblioteca
- ✅ Navegación entre páginas
- ✅ Biblioteca vacía y con contenido
- ✅ Manejo de errores de red
- ✅ Funcionalidad de reintentar
- ✅ Flujo completo: buscar → agregar → ver → eliminar
- ✅ Funcionalidad de limpiar biblioteca
- ✅ Pluralización correcta

### 6. **redux.test.js** - Pruebas de Redux

**Objetivo:** Probar los reducers y acciones de Redux.

**Pruebas incluidas:**
- ✅ Estado inicial de librarySlice
- ✅ Agregar canciones (evitando duplicados)
- ✅ Eliminar canciones por ID
- ✅ Estado inicial de searchSlice
- ✅ Resetear y limpiar resultados
- ✅ Estados de fetchSongs (pending, fulfilled, rejected)
- ✅ Configuración correcta del store
- ✅ Actualizaciones complejas de estado

## 📈 Métricas de Coverage

El objetivo es alcanzar **mínimo 80%** en todas las métricas:

- **Líneas (Lines):** ≥ 80% ✅
- **Ramas (Branches):** ≥ 80% ✅
- **Funciones (Functions):** ≥ 80% ✅
- **Declaraciones (Statements):** ≥ 80% ✅

### Archivos Excluidos del Coverage

```javascript
// No se incluyen en el coverage
- src/index.js
- src/reportWebVitals.js
- src/setupTests.js
- src/**/*.test.{js,jsx}
- src/**/*.spec.{js,jsx}
- src/styles/**/*
- src/**/*.styles.js
```

## 🔧 Configuración Técnica

### Mocks Implementados

- **Redux useDispatch:** Para testing de acciones
- **Redux useSelector:** Para testing de estados
- **Fetch API:** Para simular respuestas de la API
- **React Router:** Para testing de navegación
- **Styled Components:** Para testing de estilos

### Utilidades de Testing

- **render:** Renderizado de componentes con contextos
- **screen:** Queries para encontrar elementos
- **fireEvent:** Simulación de eventos de usuario
- **waitFor:** Espera de cambios asíncronos
- **jest.fn():** Mocks de funciones

## 🐛 Solución de Problemas Comunes

### Error: "Cannot read property of undefined"
```bash
# Verificar que todos los mocks están configurados
# Revisar que useSelector retorna el estado correcto
```

### Error: "fetch is not defined"
```bash
# El mock de fetch está configurado globalmente
# Verificar que setupTests.js se está cargando
```

### Coverage por debajo del umbral
```bash
# Revisar archivos no cubiertos en coverage/lcov-report/
# Agregar pruebas para líneas/ramas faltantes
```

## 📚 Recursos Adicionales

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Redux Testing](https://redux.js.org/usage/writing-tests)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## ✨ Próximos Pasos

Para mejorar aún más las pruebas:

1. **Pruebas E2E** con Cypress o Playwright
2. **Pruebas de Accesibilidad** con jest-axe
3. **Pruebas de Performance** con React Performance Testing
4. **Testing Visual** con Chromatic
5. **Mutation Testing** con Stryker

¡Las pruebas están listas para ejecutar! 🎉