import React from 'react';
import CodeEditor from './CodeEditor';

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <div className="app-brand-mark" aria-hidden="true">
            <i className="fa-solid fa-code"></i>
          </div>
          <div className="app-brand-copy">
            <p className="app-eyebrow">CODE PLAYGROUND</p>
            <h1>CodeRun <span>Workspace</span></h1>
          </div>
        </div>
        <div className="app-header-meta">
          <span className="app-local-badge"><span className="app-status-dot"></span>Local sandbox</span>
          <span className="app-shortcut"><kbd>Ctrl</kbd><span>+</span><kbd>Enter</kbd><span>to run</span></span>
        </div>
      </header>
      <CodeEditor />
    </main>
  );
}

export default App;
