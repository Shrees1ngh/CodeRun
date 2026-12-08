import React from 'react';
import CodeEditor from './CodeEditor';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', padding: '1rem', overflow: 'hidden', backgroundColor: '#0f0f0f' }}>
      <h1 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <i className="fa-solid fa-code" style={{ color: '#24E0D9' }}></i> Standalone Code Execution Sandbox
      </h1>
      <CodeEditor />
    </div>
  );
}

export default App;
