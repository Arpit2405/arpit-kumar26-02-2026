import React, { useState } from 'react';
import { SimpleDoor } from './components/SimpleDoor';
import { InvitationContent } from './components/InvitationContent';

const App: React.FC = () => {
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleOpenGate = () => {
    setIsGateOpen(true);
    // Show content immediately as the door zooms/fades out
    setShowContent(true);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 
        The Content is rendered behind the gate initially.
        We keep it mounted so it's ready when revealed.
      */}
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 ${isGateOpen ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
      >
         {/* Only enable scrolling on the content when gate is fully open to prevent interaction issues */}
         <div className={`w-full h-full ${isGateOpen ? 'overflow-auto pointer-events-auto' : 'overflow-hidden pointer-events-none'}`}>
             <InvitationContent />
         </div>
      </div>

      {/* The Gate Overlay */}
      <SimpleDoor onOpen={handleOpenGate} isOpen={isGateOpen} />
    </div>
  );
};

export default App;