import React, { useState } from 'react';

interface VectorPlaygroundProps {
    backToMenu: () => void;
}

const VectorPlayground: React.FC<VectorPlaygroundProps> = ({ backToMenu }) => {
    const [vectorA, setVectorA] = useState({ x: 2, y: 3 });
    const [vectorB, setVectorB] = useState({ x: 4, y: -1 });

    const vectorSum = { x: vectorA.x + vectorB.x, y: vectorA.y + vectorB.y };

    const GRID_SIZE = 200;
    const SCALE = 20;
    const ORIGIN = { x: GRID_SIZE / 2, y: GRID_SIZE / 2 };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-dark-text-primary">Vector Playground</h2>
                <button onClick={backToMenu} className="bg-dark-border text-dark-text-secondary px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                    &larr; Back to Games
                </button>
            </div>
            <p className="text-md text-dark-text-secondary mb-6">Experiment with vector addition. Drag the sliders to change the vectors.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-dark-card p-6 rounded-lg">
                    <h3 className="font-bold text-lg mb-4 text-cyan-400">Controls</h3>
                    <div className="space-y-4">
                        <div>
                            <p className="font-semibold">Vector A: [{vectorA.x}, {vectorA.y}]</p>
                            <label>X: <input type="range" min="-5" max="5" value={vectorA.x} onChange={e => setVectorA(v => ({...v, x: +e.target.value}))} className="w-full" /></label>
                            <label>Y: <input type="range" min="-5" max="5" value={vectorA.y} onChange={e => setVectorA(v => ({...v, y: +e.target.value}))} className="w-full" /></label>
                        </div>
                        <div>
                            <p className="font-semibold">Vector B: [{vectorB.x}, {vectorB.y}]</p>
                            <label>X: <input type="range" min="-5" max="5" value={vectorB.x} onChange={e => setVectorB(v => ({...v, x: +e.target.value}))} className="w-full" /></label>
                            <label>Y: <input type="range" min="-5" max="5" value={vectorB.y} onChange={e => setVectorB(v => ({...v, y: +e.target.value}))} className="w-full" /></label>
                        </div>
                         <div>
                            <p className="font-bold text-lg text-green-400">Resultant Vector (A + B):</p>
                            <p className="text-2xl font-mono bg-dark-border p-2 rounded">[{vectorSum.x}, {vectorSum.y}]</p>
                        </div>
                    </div>
                </div>

                <div className="bg-dark-card p-4 rounded-lg flex justify-center items-center">
                    <svg width={GRID_SIZE} height={GRID_SIZE} className="bg-dark-bg rounded">
                        {/* Grid lines */}
                        <path d={`M ${GRID_SIZE/2} 0 V ${GRID_SIZE}`} stroke="#4A5568" strokeWidth="0.5" />
                        <path d={`M 0 ${GRID_SIZE/2} H ${GRID_SIZE}`} stroke="#4A5568" strokeWidth="0.5" />

                        {/* Vector A */}
                        <line x1={ORIGIN.x} y1={ORIGIN.y} x2={ORIGIN.x + vectorA.x * SCALE} y2={ORIGIN.y - vectorA.y * SCALE} stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrow-a)" />
                        
                        {/* Vector B */}
                        <line x1={ORIGIN.x} y1={ORIGIN.y} x2={ORIGIN.x + vectorB.x * SCALE} y2={ORIGIN.y - vectorB.y * SCALE} stroke="#F472B6" strokeWidth="2" markerEnd="url(#arrow-b)" />
                        
                        {/* Vector Sum */}
                         <line x1={ORIGIN.x} y1={ORIGIN.y} x2={ORIGIN.x + vectorSum.x * SCALE} y2={ORIGIN.y - vectorSum.y * SCALE} stroke="#34D399" strokeWidth="3" markerEnd="url(#arrow-sum)" />

                        <defs>
                            <marker id="arrow-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" />
                            </marker>
                            <marker id="arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#F472B6" />
                            </marker>
                            <marker id="arrow-sum" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#34D399" />
                            </marker>
                        </defs>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default VectorPlayground;
