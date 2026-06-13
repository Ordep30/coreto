import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('coreto.db');

// cria a tabela quando o app abre
export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS eventos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      tipo TEXT NOT NULL,
      bairro TEXT NOT NULL,
      data TEXT NOT NULL,
      horario TEXT NOT NULL,
      descricao TEXT,
      contato TEXT
    );
  `);
}

export function getEventos() {
  const resultado = db.getAllSync('SELECT * FROM eventos ORDER BY id DESC;');
  return resultado;
}

export function getEventosPorTipo(tipo) {
  const resultado = db.getAllSync('SELECT * FROM eventos WHERE tipo = ? ORDER BY id DESC;', [tipo]);
  return resultado;
}

export function addEvento(titulo, tipo, bairro, data, horario, descricao, contato) {
  db.runSync(
    'INSERT INTO eventos (titulo, tipo, bairro, data, horario, descricao, contato) VALUES (?, ?, ?, ?, ?, ?, ?);',
    [titulo, tipo, bairro, data, horario, descricao, contato]
  );
}

export function updateEvento(id, titulo, tipo, bairro, data, horario, descricao, contato) {
  db.runSync(
    'UPDATE eventos SET titulo=?, tipo=?, bairro=?, data=?, horario=?, descricao=?, contato=? WHERE id=?;',
    [titulo, tipo, bairro, data, horario, descricao, contato, id]
  );
}

export function deleteEvento(id) {
  db.runSync('DELETE FROM eventos WHERE id=?;', [id]);
}
