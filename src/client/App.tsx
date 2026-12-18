import React from 'react';

export const App: React.FC = () => {
  return (
    <main className="w-screen h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center p-8 select-none">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-emerald-400 font-mono">
          ClayBytes v3 — Clean Workspace
        </h1>
        <p className="text-slate-400 text-sm">
          The previous UI elements have been cleared. Ready for you to re-create your custom UI.
        </p>
      </div>
    </main>
  );
};

export default App;
