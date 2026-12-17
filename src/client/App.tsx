import React from 'react';
import { ComponentShowcase } from './components/ComponentShowcase';

export const App: React.FC = () => {
  return (
    <div className="w-screen h-screen bg-[#030712] overflow-hidden">
      <ComponentShowcase onBackToApp={() => {}} />
    </div>
  );
};

export default App;
