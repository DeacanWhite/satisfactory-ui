/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, Plus, Minus, Maximize, Minimize, Settings, Layers, 
  Upload, Eye, FileText, Zap, Box, Hexagon, Component, 
  MousePointer2, Hand, PenLine, Type, Palette, X, ChevronUp, Bell, HelpCircle,
  Eraser, Waypoints, Undo, Redo, EyeOff, Trash2, Droplet, ChevronDown
} from 'lucide-react';

const ColorPicker = ({ selectedColor, onSelectColor, onClose }: { selectedColor: string, onSelectColor: (c: string) => void, onClose: () => void }) => {
  const recentColors = ['#FA9E05', '#2196F3', '#FF4B4B', '#4CAF50', '#FFFFFF', '#2C3136', '#9C27B0'];
  return (
    <div className="absolute bottom-12 right-0 bg-surface-card w-[280px] rounded border border-surface-panel shadow-2xl z-50 flex flex-col font-mono text-xs origin-bottom-right p-3">
       <div className="flex justify-between items-center mb-3">
          <span className="font-bold text-white text-sm">Select Color</span>
          <button onClick={onClose} className="text-text-secondary hover:text-white"><X size={14} /></button>
       </div>
       
       <div className="h-32 rounded bg-gradient-to-tr from-black via-[#7A9BB8] to-white relative w-full mb-4 cursor-crosshair">
          <div className="absolute top-[30%] left-[60%] w-3 h-3 rounded-full border border-white shadow"></div>
       </div>

       <div className="flex justify-between text-text-secondary mb-1">
         <span>OPACITY</span>
         <span>100%</span>
       </div>
       <div className="h-3 w-full bg-[#1A1D21] rounded relative cursor-pointer mb-5 border border-surface-panel flex">
          <div className="h-full w-full bg-gradient-to-r from-transparent to-[#7A9BB8]"></div>
          <div className="absolute right-0 -top-1 w-2 h-5 bg-white rounded-sm shadow border border-gray-300"></div>
       </div>

       <div className="flex items-center gap-2 mb-4 text-text-secondary">
          <span className="w-8">HEX</span>
          <div className="bg-surface-bg flex-1 flex items-center px-2 py-1.5 rounded border border-surface-panel">
            <span className="mr-1">#</span>
            <input type="text" value={selectedColor.replace('#', '')} readOnly className="bg-transparent text-white outline-none w-full uppercase" />
          </div>
       </div>

       <div className="grid grid-cols-2 gap-2 mb-4 text-text-secondary text-[10px]">
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">R</span><input className="bg-transparent w-full text-white" value="33" readOnly />
         </div>
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">H</span><input className="bg-transparent w-full text-white" value="-" readOnly />
         </div>
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">G</span><input className="bg-transparent w-full text-white" value="150" readOnly />
         </div>
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">S</span><input className="bg-transparent w-full text-white" value="%" readOnly />
         </div>
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">B</span><input className="bg-transparent w-full text-white" value="243" readOnly />
         </div>
         <div className="flex items-center bg-surface-bg px-2 py-1.5 rounded border border-surface-panel">
            <span className="w-4">L</span><input className="bg-transparent w-full text-white" value="%" readOnly />
         </div>
       </div>

       <div>
           <div className="text-[10px] text-text-secondary mb-2 uppercase tracking-wider">Recent Palettes</div>
           <div className="flex gap-2">
              {recentColors.map(c => (
                <button key={c} onClick={() => onSelectColor(c)} className={`w-5 h-5 rounded-full border border-surface-card ${selectedColor === c ? 'ring-2 ring-white' : ''}`} style={{ backgroundColor: c }}></button>
              ))}
           </div>
       </div>

       <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-surface-panel">
          <button onClick={onClose} className="px-4 py-2 rounded text-text-secondary border border-surface-panel hover:text-white transition-colors">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 rounded bg-industrial-orange text-black font-bold hover:bg-orange-500 transition-colors">Apply Color</button>
       </div>
    </div>
  );
};

export default function App() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#2196F3');
  const [activeTool, setActiveTool] = useState('select');
  const [isLayersOpen, setIsLayersOpen] = useState(false);
  const [layers, setLayers] = useState([
    { id: 1, name: 'Terrain', visible: true, opacity: 100 },
    { id: 2, name: 'Logistics', visible: true, opacity: 80 },
    { id: 3, name: 'Production', visible: true, opacity: 60 },
    { id: 4, name: 'Power Grid', visible: true, opacity: 100 },
  ]);

  const toggleLayerVisibility = (id: number) => {
    setLayers(layers.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  const updateLayerOpacity = (id: number, opacity: number) => {
    setLayers(layers.map(l => l.id === id ? { ...l, opacity } : l));
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  };

  return (
    <div className="flex h-screen w-full bg-surface-bg text-text-primary overflow-hidden font-sans">
      {/* Main Map Area */}
      <main className="flex-1 relative map-grid flex overflow-hidden">
         {/* Top Left Branding / Zoom Controls */}
         <div className="absolute top-4 left-4 flex flex-col gap-4 z-10">
            <div className="text-industrial-orange font-bold text-xl drop-shadow-md">
              MAP_VIEWER_ALPHA
            </div>
            
            {/* View controls */}
            <div className="flex flex-col bg-surface-card rounded-md shadow-lg border border-surface-panel w-10">
              <button className="h-10 flex items-center justify-center text-text-secondary hover:text-white border-b border-surface-panel transition-colors">
                <Plus size={18} />
              </button>
              <button className="h-10 flex items-center justify-center text-text-secondary hover:text-white border-b border-surface-panel transition-colors">
                <Minus size={18} />
              </button>
              <button 
                onClick={toggleFullscreen}
                className="h-10 flex items-center justify-center text-text-secondary hover:text-white transition-colors"
                title="Fullscreen Map View"
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            </div>
         </div>

         {/* Bottom Left Layers */}
         <div className="absolute bottom-4 left-4 z-10 flex flex-col-reverse items-start gap-2">
            {!isLayersOpen ? (
              <button 
                onClick={() => setIsLayersOpen(true)}
                className="flex items-center gap-2 bg-surface-card px-4 py-2 rounded-md shadow-lg border border-surface-panel text-industrial-orange font-medium text-sm transition-colors hover:bg-surface-panel"
              >
                <Layers size={16} />
                Layers
                <ChevronUp size={16} className="ml-2" />
              </button>
            ) : (
              <div className="bg-surface-card rounded-md shadow-lg border border-surface-panel w-[260px] flex flex-col pointer-events-auto">
                <div 
                  className="flex items-center justify-between px-4 py-3 border-b border-surface-panel cursor-pointer hover:bg-surface-panel/50 transition-colors"
                  onClick={() => setIsLayersOpen(false)}
                >
                   <div className="flex items-center gap-2 text-industrial-orange font-medium text-sm">
                     <Layers size={16} />
                     Layers
                   </div>
                   <ChevronDown size={16} className="text-industrial-orange" />
                </div>
                <div className="p-4 space-y-5 max-h-[400px] overflow-y-auto">
                  {layers.map(layer => (
                    <div key={layer.id} className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3 text-sm text-text-secondary">
                         <button 
                           onClick={() => toggleLayerVisibility(layer.id)}
                           className={`hover:text-white transition-colors ${layer.visible ? 'text-industrial-orange' : ''}`}
                         >
                           {layer.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                         </button>
                         <span className="flex-1 truncate">{layer.name}</span>
                         <button className="hover:text-white transition-colors" onClick={() => setLayers(layers.filter(l => l.id !== layer.id))}>
                           <Trash2 size={16} />
                         </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <Droplet size={14} className="text-text-secondary" />
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={layer.opacity}
                          onChange={(e) => updateLayerOpacity(layer.id, parseInt(e.target.value))}
                           className="w-full h-1 bg-surface-panel rounded-full appearance-none cursor-pointer"
                           style={{
                             background: `linear-gradient(to right, #FA9E05 ${(layer.opacity)}%, #2C3136 ${(layer.opacity)}%)`
                           }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Add layer button */}
                <div className="p-3 border-t border-surface-panel">
                  <button 
                    onClick={() => setLayers([...layers, { id: Date.now(), name: `New Layer ${layers.length + 1}`, visible: true, opacity: 100 }])}
                    className="w-full flex items-center justify-center gap-2 py-2 border border-dashed border-surface-panel rounded text-text-secondary text-sm hover:text-white hover:border-text-secondary transition-colors"
                  >
                    <Plus size={16} />
                    Add Layer
                  </button>
                </div>
              </div>
            )}
         </div>

         {/* Bottom Center Tools */}
         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
           <div className="flex items-center gap-1 bg-surface-card/90 backdrop-blur-md px-2 py-2 rounded-lg border border-surface-panel shadow-2xl relative">
              <ToolButton icon={<MousePointer2 size={18} />} active={activeTool === 'select'} onClick={() => setActiveTool('select')} />
              <ToolButton icon={<Hand size={18} />} active={activeTool === 'pan'} onClick={() => setActiveTool('pan')} />
              <div className="w-px h-6 bg-surface-panel mx-1"></div>
              <ToolButton icon={<PenLine size={18} />} active={activeTool === 'draw'} onClick={() => setActiveTool('draw')} />
              <ToolButton icon={<Eraser size={18} />} active={activeTool === 'eraser'} onClick={() => setActiveTool('eraser')} />
              <ToolButton icon={<Waypoints size={18} />} active={activeTool === 'poly-line'} onClick={() => setActiveTool('poly-line')} />
              <ToolButton icon={<Hexagon size={18} />} active={activeTool === 'poly'} onClick={() => setActiveTool('poly')} />
              <div className="w-px h-6 bg-surface-panel mx-1"></div>
              <ToolButton icon={<Undo size={18} />} active={false} onClick={() => {}} />
              <ToolButton icon={<Redo size={18} />} active={false} onClick={() => {}} />
              <div className="w-px h-6 bg-surface-panel mx-1"></div>
              <ToolButton icon={<Type size={18} />} active={activeTool === 'text'} onClick={() => setActiveTool('text')} />
              <div className="relative">
                <button 
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className={`w-8 h-8 rounded-md flex items-center justify-center relative transition-colors ${showColorPicker ? 'bg-surface-panel text-white' : 'text-text-secondary hover:text-white hover:bg-surface-panel/50'}`}
                >
                  <Palette size={18} style={{ color: selectedColor }} />
                </button>
                {showColorPicker && (
                  <ColorPicker 
                    selectedColor={selectedColor} 
                    onSelectColor={(c) => { setSelectedColor(c); }} 
                    onClose={() => setShowColorPicker(false)} 
                  />
                )}
              </div>
           </div>
         </div>

         {/* Menu Button (visible when sidebar is closed) */}
         <div className={`absolute top-4 right-4 z-10 flex gap-2 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
           <button
             onClick={() => setIsSidebarOpen(true)}
             className="h-10 w-10 flex items-center justify-center bg-surface-card rounded-md shadow-lg border border-surface-panel text-text-secondary hover:text-white transition-colors"
           >
             <Menu size={20} />
           </button>
         </div>
      </main>

      {/* Right Sidebar */}
      <aside 
        className={`bg-surface-card flex flex-col border-l border-surface-panel z-20 shrink-0 h-full transition-all duration-300 ${isSidebarOpen ? 'w-[280px]' : 'w-0 overflow-hidden border-none opacity-0'}`}
      >
         <div className="flex-1 overflow-y-auto w-[280px]">
           {/* Header */}
           <div className="p-5 border-b border-surface-panel">
             <div className="flex items-center justify-between">
               <h1 className="text-xl font-mono font-bold text-text-primary flex items-center gap-2">
                 <span className="w-3 h-6 bg-industrial-orange rounded-[1px] block"></span>
                 FICSIT Planner
               </h1>
               <button onClick={() => setIsSidebarOpen(false)} className="text-text-secondary hover:text-white transition-colors">
                 <Menu size={20} />
               </button>
             </div>
             <div className="text-[10px] text-text-secondary font-mono mt-1 ml-5">Pioneer OS v1.0</div>
             
             <button className="mt-5 w-full flex items-center justify-center gap-2 bg-surface-panel hover:bg-surface-panel/80 text-text-secondary hover:text-white border border-surface-panel py-2 rounded transition-colors text-sm font-medium">
                <Upload size={16} />
                Upload Save File
             </button>
           </div>

           {/* Tabs */}
           <div className="grid grid-cols-2 border-b border-surface-panel text-sm font-medium">
             <button className="py-3 text-industrial-orange border-b-2 border-industrial-orange flex items-center justify-center gap-2">
               <Eye size={16} /> Visibility
             </button>
             <button className="py-3 text-text-secondary hover:text-white flex items-center justify-center gap-2 transition-colors">
               <FileText size={16} /> Notes
             </button>
           </div>

           {/* Filters */}
           <div className="p-5 space-y-6">
              <div>
                <div className="text-[10px] font-mono font-bold text-text-secondary uppercase tracking-widest mb-3">Global Filters</div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-industrial-orange text-[#1A1D21] font-bold py-1.5 rounded text-sm hover:bg-orange-400 transition-colors">Show All</button>
                  <button className="bg-surface-panel text-text-secondary font-medium py-1.5 rounded text-sm hover:text-white transition-colors">Hide All</button>
                </div>
              </div>

              {/* hardcoded examples of building toggles. exact names and groups are not final. just placeholder*/}
              <FilterSection title="Production Buildings">
                <FilterRow label="Constructors" icon={<Component size={14} />} active />
                <FilterRow label="Assemblers" icon={<Layers size={14} />} active />
                <FilterRow label="Manufacturers" icon={<Box size={14} />} />
              </FilterSection>

              <FilterSection title="Power Infrastructure">
                <FilterRow label="Power Poles" icon={<Zap size={14} />} active />
                <FilterRow label="Generators" icon={<Hexagon size={14} />} />
              </FilterSection>

              <FilterSection title="Resource Nodes">
                <FilterRow label="Iron Ore" badges={['I', 'N', 'P']} />
                <FilterRow label="Copper Ore" badges={['I', 'N', 'P']} />
                <FilterRow label="Limestone" badges={['I', 'N', 'P']} />
              </FilterSection>

               <FilterSection title="Resource Wells">
                <FilterRow label="Nitrogen Gas" badges={['I', 'N', 'P']} />
                <FilterRow label="Crude Oil" badges={['I', 'N', 'P']} />
                <FilterRow label="Water" badges={['I', 'N', 'P']} />
              </FilterSection>
           </div>
         </div>

         {/* Bottom Settings currently no functionality*/}
         <div className="p-4 border-t border-surface-panel w-[280px]">
            <button className="flex items-center gap-2 text-text-secondary hover:text-white text-sm font-medium w-full transition-colors">
              <Settings size={18} />
              Settings
            </button>
         </div>
      </aside>
    </div>
  );
}

function ToolButton({ icon, active, onClick }: { icon: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-8 h-8 rounded flex items-center justify-center transition-all ${active ? 'bg-machinery-blue text-white shadow-md' : 'text-text-secondary hover:text-white hover:bg-surface-panel/80'}`}
    >
      {icon}
    </button>
  );
}

function FilterSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] font-mono font-bold text-text-secondary uppercase tracking-widest mb-3">{title}</div>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}

function FilterRow({ label, icon, active, badges }: { label: string, icon?: React.ReactNode, active?: boolean, badges?: string[] }) {
  return (
    <div className="flex items-center justify-between group cursor-pointer">
      <div className="flex items-center gap-2 text-text-secondary group-hover:text-white transition-colors text-sm font-medium">
        {icon}
        <span>{label}</span>
      </div>
      {badges ? (
        <div className="flex gap-1.5">
           {badges.map((b, i) => (
             <span key={i} className={`text-[9px] w-4 h-4 flex items-center justify-center font-mono rounded-[2px] ${b === 'N' ? 'bg-industrial-orange text-black' : 'bg-surface-panel text-text-secondary'}`}>
               {b}
             </span>
           ))}
        </div>
      ) : (
        <div className={`w-7 h-[14px] rounded-full relative transition-colors ${active ? 'bg-industrial-orange' : 'bg-surface-panel'}`}>
          <div className={`absolute top-[1px] w-3 h-3 rounded-full bg-white transition-all ${active ? 'right-[2px]' : 'left-[2px]'}`}></div>
        </div>
      )}
    </div>
  );
}
