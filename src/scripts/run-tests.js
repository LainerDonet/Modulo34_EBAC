// scripts/run-tests.js
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧪 Iniciando suite de pruebas para Biblioteca Musical...\n');

// Verificar que los archivos de prueba existen
const testFiles = [
  'src/tests/Header.test.js',
  'src/tests/SearchBar.test.js',
  'src/tests/SearchResults.test.js',
  'src/tests/Library.test.js',
  'src/tests/App.test.js',
  'src/tests/redux.test.js'
];

console.log('📁 Verificando archivos de prueba...');
testFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - No encontrado`);
  }
});

console.log('\n🚀 Ejecutando pruebas con coverage...\n');

// Configuración del comando jest
const jestArgs = [
  '--coverage',
  '--verbose',
  '--watchAll=false',
  '--testPathPattern=src/tests/',
  '--collectCoverageFrom=src/**/*.{js,jsx}',
  '--collectCoverageFrom=!src/index.js',
  '--collectCoverageFrom=!src/reportWebVitals.js',
  '--collectCoverageFrom=!src/setupTests.js',
  '--collectCoverageFrom=!src/**/*.test.{js,jsx}',
  '--collectCoverageFrom=!src/**/*.spec.{js,jsx}',
  '--collectCoverageFrom=!src/styles/**/*',
  '--collectCoverageFrom=!src/**/*.styles.js'
];

const jest = spawn('npx', ['jest', ...jestArgs], {
  stdio: 'inherit',
  shell: true
});

jest.on('error', (error) => {
  console.error(`❌ Error ejecutando pruebas: ${error.message}`);
  process.exit(1);
});

jest.on('close', (code) => {
  if (code === 0) {
    console.log('\n✅ ¡Todas las pruebas pasaron exitosamente!');
    console.log('\n📊 Reporte de coverage generado en: coverage/lcov-report/index.html');
    console.log('📈 Para ver el reporte detallado, abre el archivo HTML en tu navegador.');
    
    // Verificar umbrales de coverage
    checkCoverageThresholds();
  } else {
    console.log(`\n❌ Las pruebas fallaron con código: ${code}`);
    process.exit(code);
  }
});

function checkCoverageThresholds() {
  const coverageSummaryPath = path.join(__dirname, '..', 'coverage', 'coverage-summary.json');
  
  if (fs.existsSync(coverageSummaryPath)) {
    const coverageSummary = JSON.parse(fs.readFileSync(coverageSummaryPath, 'utf8'));
    const total = coverageSummary.total;
    
    console.log('\n📊 Resumen de Coverage:');
    console.log(`  📄 Líneas: ${total.lines.pct}% (${total.lines.covered}/${total.lines.total})`);
    console.log(`  🌿 Ramas: ${total.branches.pct}% (${total.branches.covered}/${total.branches.total})`);
    console.log(`  ⚡ Funciones: ${total.functions.pct}% (${total.functions.covered}/${total.functions.total})`);
    console.log(`  📝 Declaraciones: ${total.statements.pct}% (${total.statements.covered}/${total.statements.total})`);
    
    const threshold = 80;
    const meetsThreshold = (
      total.lines.pct >= threshold &&
      total.branches.pct >= threshold &&
      total.functions.pct >= threshold &&
      total.statements.pct >= threshold
    );
    
    if (meetsThreshold) {
      console.log(`\n🎉 ¡Excelente! El coverage supera el umbral mínimo del ${threshold}%`);
    } else {
      console.log(`\n⚠️  Algunos métricas están por debajo del umbral del ${threshold}%`);
      console.log('💡 Considera agregar más pruebas para mejorar el coverage.');
    }
  }
}

// Manejo de señales para limpieza
process.on('SIGINT', () => {
  console.log('\n🛑 Pruebas interrumpidas por el usuario');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Proceso terminado');
  process.exit(0);
});