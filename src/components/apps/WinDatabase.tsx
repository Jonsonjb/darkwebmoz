import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Database, 
  Play, 
  HelpCircle, 
  RotateCcw,
  Layers,
  Table
} from 'lucide-react';

interface TableData {
  name: string;
  columns: string[];
  rows: string[][];
}

export const WinDatabase: React.FC = () => {
  // Mini SGBD em memória pré-carregado com a Base de Dados de um Supermercado
  const [tables, setTables] = useState<Record<string, TableData>>({
    produtos: {
      name: 'produtos',
      columns: ['id', 'nome', 'preco_mzn', 'stock'],
      rows: [
        ['1', 'Farinha de Milho 1kg', '65', '120'],
        ['2', 'Arroz Branco 5kg', '350', '85'],
        ['3', 'Óleo Alimentar 1L', '110', '40'],
        ['4', 'Açúcar Castanho 1kg', '75', '200'],
        ['5', 'Sabão em Barra', '45', '150']
      ]
    },
    vendas: {
      name: 'vendas',
      columns: ['id_venda', 'produto_id', 'qtd', 'data'],
      rows: [
        ['101', '1', '2', '2026-05-12'],
        ['102', '3', '1', '2026-05-12']
      ]
    }
  });

  const [sqlInput, setSqlInput] = useState<string>(
    'SELECT * FROM produtos;'
  );
  
  const [queryResult, setQueryResult] = useState<{
    columns: string[];
    rows: string[][];
    message?: string;
  } | null>({
    columns: ['id', 'nome', 'preco_mzn', 'stock'],
    rows: [
      ['1', 'Farinha de Milho 1kg', '65', '120'],
      ['2', 'Arroz Branco 5kg', '350', '85'],
      ['3', 'Óleo Alimentar 1L', '110', '40'],
      ['4', 'Açúcar Castanho 1kg', '75', '200'],
      ['5', 'Sabão em Barra', '45', '150']
    ],
    message: 'Query executada com sucesso. 5 linhas retornadas.'
  });

  const [executionLogs, setExecutionLogs] = useState<string[]>([
    'KUVONA_SQL_ENGINE v1.0',
    'SGBD em memória inicializado. Tabelas ativas: produtos, vendas.'
  ]);

  const handleExecuteSQL = (e: React.FormEvent) => {
    e.preventDefault();
    const query = sqlInput.trim();
    if (!query) return;

    playSound('click');
    setExecutionLogs(prev => [...prev, `SQL> ${query}`]);

    // Interpretador SQL Simples
    const upperQuery = query.toUpperCase();

    // 1. CREATE TABLE
    if (upperQuery.startsWith('CREATE TABLE')) {
      // Exemplo: CREATE TABLE stock (id, item, qtd)
      const match = query.match(/CREATE\s+TABLE\s+(\w+)\s*\((.+)\)/i);
      if (match && match[1] && match[2]) {
        const tableName = match[1].toLowerCase();
        const colsRaw = match[2];
        const columns = colsRaw.split(',').map(c => c.trim().split(' ')[0]); // Pega apenas os nomes das colunas

        setTables(prev => ({
          ...prev,
          [tableName]: {
            name: tableName,
            columns,
            rows: []
          }
        }));

        playSound('success');
        const msg = `Tabela "${tableName}" criada com sucesso com as colunas: ${columns.join(', ')}.`;
        setQueryResult({ columns: [], rows: [], message: msg });
        setExecutionLogs(l => [...l, `✓ ${msg}`]);
        notify(msg, 'success', 'SGBD: CREATE TABLE');
      } else {
        playSound('error');
        const err = 'Erro de Sintaxe: O comando CREATE TABLE deve seguir o formato: CREATE TABLE nome (col1, col2, ...)';
        setQueryResult({ columns: [], rows: [], message: err });
        setExecutionLogs(l => [...l, `✗ ${err}`]);
      }
    } 
    // 2. INSERT INTO
    else if (upperQuery.startsWith('INSERT INTO')) {
      // Exemplo: INSERT INTO produtos VALUES (6, 'Cerveja 2M', 70, 50)
      const match = query.match(/INSERT\s+INTO\s+(\w+)\s+VALUES\s*\((.+)\)/i);
      if (match && match[1] && match[2]) {
        const tableName = match[1].toLowerCase();
        const valuesRaw = match[2];
        
        // Faz o parsing simples dos valores separados por vírgula, removendo aspas
        const rowValues = valuesRaw.split(',').map(v => {
          let cleanVal = v.trim();
          if (cleanVal.startsWith("'") && cleanVal.endsWith("'")) cleanVal = cleanVal.slice(1, -1);
          if (cleanVal.startsWith('"') && cleanVal.endsWith('"')) cleanVal = cleanVal.slice(1, -1);
          return cleanVal;
        });

        if (tables[tableName]) {
          setTables(prev => {
            const targetTable = prev[tableName];
            return {
              ...prev,
              [tableName]: {
                ...targetTable,
                rows: [...targetTable.rows, rowValues]
              }
            };
          });

          playSound('success');
          const msg = `1 linha inserida com sucesso na tabela "${tableName}".`;
          setQueryResult({ columns: [], rows: [], message: msg });
          setExecutionLogs(l => [...l, `✓ ${msg}`]);
          notify(msg, 'success', 'SGBD: INSERT INTO');
        } else {
          playSound('error');
          const err = `Erro: A tabela "${tableName}" não existe na base de dados.`;
          setQueryResult({ columns: [], rows: [], message: err });
          setExecutionLogs(l => [...l, `✗ ${err}`]);
        }
      } else {
        playSound('error');
        const err = 'Erro de Sintaxe: O comando INSERT INTO deve seguir o formato: INSERT INTO nome VALUES (val1, val2, ...)';
        setQueryResult({ columns: [], rows: [], message: err });
        setExecutionLogs(l => [...l, `✗ ${err}`]);
      }
    } 
    // 3. SELECT
    else if (upperQuery.startsWith('SELECT')) {
      // Exemplo: SELECT * FROM produtos
      const match = query.match(/SELECT\s+(.+)\s+FROM\s+(\w+)/i);
      if (match && match[1] && match[2]) {
        const tableName = match[2].toLowerCase();

        if (tables[tableName]) {
          playSound('success');
          const targetTable = tables[tableName];
          
          setQueryResult({
            columns: targetTable.columns,
            rows: targetTable.rows,
            message: `Query executada com sucesso. ${targetTable.rows.length} linhas retornadas da tabela "${tableName}".`
          });
          setExecutionLogs(l => [...l, `✓ SELECT retornado com sucesso (${targetTable.rows.length} linhas).`]);
        } else {
          playSound('error');
          const err = `Erro: A tabela "${tableName}" não existe na base de dados.`;
          setQueryResult({ columns: [], rows: [], message: err });
          setExecutionLogs(l => [...l, `✗ ${err}`]);
        }
      } else {
        playSound('error');
        const err = 'Erro de Sintaxe: O comando SELECT deve seguir o formato: SELECT * FROM nome';
        setQueryResult({ columns: [], rows: [], message: err });
        setExecutionLogs(l => [...l, `✗ ${err}`]);
      }
    } else {
      playSound('error');
      const err = 'Comando SQL não suportado. Utilize CREATE TABLE, INSERT INTO ou SELECT * FROM.';
      setQueryResult({ columns: [], rows: [], message: err });
      setExecutionLogs(l => [...l, `✗ ${err}`]);
    }
  };

  const handleLoadPreset = (type: 'select' | 'insert' | 'create') => {
    playSound('click');
    if (type === 'select') {
      setSqlInput('SELECT * FROM produtos;');
    } else if (type === 'insert') {
      setSqlInput("INSERT INTO produtos VALUES ('6', 'Caril de Amendoim Embalado', '150', '30');");
    } else if (type === 'create') {
      setSqlInput("CREATE TABLE fornecedores (id, empresa, contato);");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Database className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">INTERPRETADOR DE BASE DE DADOS SQL // WIN_DATABASE</div>
          <div className="text-[9px] text-[var(--text-muted)]">SGBD em Memória: Execução de Comandos CREATE TABLE, INSERT e SELECT</div>
        </div>
      </div>

      {/* Database Schema Viewer */}
      <div className="bg-[#010502] border border-[#00ff88]/30 p-2 mb-3 flex items-center gap-3 overflow-x-auto text-xs">
        <span className="font-bold text-white shrink-0 flex items-center gap-1">
          <Table size={12} className="text-[#00ff88]" /> Tabelas em Memória:
        </span>
        {Object.keys(tables).map(tName => (
          <div key={tName} className="bg-black px-2 py-0.5 border border-gray-800 text-[10px] text-[#00ff88] flex items-center gap-1 shrink-0">
            <span>{tName}</span>
            <span className="text-gray-500 font-sans">({tables[tName].rows.length})</span>
          </div>
        ))}
      </div>

      {/* Main Execution Split View */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: SQL Input and Console */}
        <div className="w-full md:w-72 flex flex-col justify-between gap-2">
          
          {/* SQL Input Area */}
          <div className="flex-1 flex flex-col bg-[#030503] border border-[#00ff88]/30 p-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-[#00ff88] mb-1.5">
              <span>CONSOLA DE COMANDOS SQL</span>
              <button 
                onClick={() => { playSound('click'); setSqlInput(''); }}
                className="text-gray-500 hover:text-white"
                title="Limpar Editor"
              >
                <RotateCcw size={10} />
              </button>
            </div>

            <textarea
              value={sqlInput}
              onChange={(e) => setSqlInput(e.target.value)}
              placeholder="Digite sua query SQL aqui..."
              spellCheck={false}
              className="flex-1 bg-transparent text-xs text-white font-mono outline-none resize-none"
            />

            {/* Presets */}
            <div className="flex gap-1 pt-1.5 border-t border-gray-900 mt-1">
              <button
                onClick={() => handleLoadPreset('select')}
                className="flex-1 py-0.5 bg-[#001a0e] text-[#00ff88] text-[9px] font-bold border border-[#00ff88]/30 hover:bg-[#00ff88] hover:text-black transition-colors"
              >
                SELECT
              </button>

              <button
                onClick={() => handleLoadPreset('insert')}
                className="flex-1 py-0.5 bg-[#001a0e] text-[#00ff88] text-[9px] font-bold border border-[#00ff88]/30 hover:bg-[#00ff88] hover:text-black transition-colors"
              >
                INSERT
              </button>

              <button
                onClick={() => handleLoadPreset('create')}
                className="flex-1 py-0.5 bg-[#001a0e] text-[#00ff88] text-[9px] font-bold border border-[#00ff88]/30 hover:bg-[#00ff88] hover:text-black transition-colors"
              >
                CREATE
              </button>
            </div>

            <button
              onClick={handleExecuteSQL}
              className="w-full mt-2 py-1.5 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors flex items-center justify-center gap-1"
            >
              <Play size={10} />
              <span>EXECUTAR QUERY</span>
            </button>
          </div>

          {/* Execution Logs */}
          <div className="h-28 bg-black border border-[#00ff88]/20 p-1.5 flex flex-col overflow-hidden">
            <span className="text-[8px] text-[var(--text-muted)] block mb-1">// HISTÓRICO DE PARSING:</span>
            <div className="flex-1 overflow-y-auto space-y-0.5 text-[9px] text-gray-300 font-mono pr-1">
              {executionLogs.map((log, i) => (
                <div key={i} className={log.startsWith('✓') ? 'text-[#00ff88] font-bold' : log.startsWith('✗') ? 'text-[#ff3333]' : ''}>
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Data Output Table Viewport */}
        <div className="flex-1 flex flex-col bg-black border border-[#00ff88]/30 overflow-hidden">
          
          <div className="bg-[#001a0e] px-3 py-1.5 border-b border-[#00ff88]/20 flex items-center justify-between text-xs">
            <span className="font-bold text-white flex items-center gap-1">
              <Table size={12} className="text-[#00ff88]" />
              <span>RESULTADO TABULAR DA QUERY</span>
            </span>
            <span className="text-[9px] text-[#00ff88]">
              SGBD EM MEMÓRIA
            </span>
          </div>

          <div className="flex-1 p-2 overflow-auto text-xs bg-[#010301]">
            {queryResult ? (
              <div className="space-y-2">
                
                {queryResult.message && (
                  <div className={`p-1.5 text-[10px] font-mono ${
                    queryResult.message.startsWith('Erro') || queryResult.message.startsWith('Comando') 
                      ? 'bg-[#330000] text-[#ff3333] border border-[#ff3333]/30' 
                      : 'bg-black text-[#00ff88] border border-[#00ff88]/20'
                  }`}>
                    {queryResult.message}
                  </div>
                )}

                {queryResult.columns.length > 0 && (
                  <table className="w-full text-left border-collapse border border-gray-800">
                    <thead>
                      <tr className="bg-[#002611] text-[#00ff88] border-b border-gray-800">
                        {queryResult.columns.map((col, idx) => (
                          <th key={idx} className="p-1.5 border-r border-gray-800 text-[10px] font-extrabold uppercase">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {queryResult.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-gray-900 hover:bg-white/5">
                          {row.map((val, cIdx) => (
                            <td key={cIdx} className="p-1.5 border-r border-gray-900 text-white font-mono text-[11px]">
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-600 italic">
                <HelpCircle size={24} className="mb-1" />
                <span>Nenhum resultado a exibir. Execute uma query SQL.</span>
              </div>
            )}
          </div>

          {/* Footer info inside table */}
          <div className="bg-[#000a05] px-2 py-1 border-t border-gray-900 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span>ENGINE: KUVONA_SQL_V1</span>
            <span>DATA_STORE: VOLATILE_RAM</span>
          </div>

        </div>

      </div>

      {/* Footer Specs */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span className="flex items-center gap-1">
          <Layers size={8} /> COMPATIBILIDADE: ANSI_SQL_SUBSET
        </span>
        <span>LATÊNCIA DE PARSING: &lt;1ms</span>
      </div>

    </div>
  );
};
