/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Play, ChevronLeft } from 'lucide-react';
import Navbar from './components/Navbar';

const GAMES = [
  {
    id: 'casino',
    name: 'Casino',
    url: 'https://play-spun-coins.lovable.app/login',
    style: { border: 0, boxShadow: 'none', width: '100%', height: '100%', overflow: 'auto' },
    sandbox: "allow-scripts allow-popups allow-forms allow-same-origin allow-popups-to-escape-sandbox allow-downloads allow-storage-access-by-user-activation"
  },
  {
    id: 'retro-bowl',
    name: 'Retro Bowl College',
    url: 'https://creditrepair911.us/assets/src/retro-bowl/college/index.html',
    style: { border: 0, width: '100%', height: '100%', background: '#000' }
  },
  {
    id: 'granny-2',
    name: 'Granny 2',
    url: 'https://creditrepair911.us/assets/src/granny/2/index.html',
    style: { border: 0, width: '100%', height: '100%', background: '#000' }
  },
  {
    id: 'fnae',
    name: 'FNAE',
    url: 'https://creditrepair911.us/assets/src/fnae/index.html',
    style: { border: 0, width: '100%', height: '100%', background: '#000' }
  }
];

export default function App() {
  const [activeGame, setActiveGame] = useState<any>(null);

  return (
    <div className="h-screen bg-slate-950 text-slate-200 flex flex-col font-sans overflow-hidden">
      <Navbar onHome={() => setActiveGame(null)} />

      <div className="flex flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {!activeGame ? (
            <motion.main 
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 overflow-y-auto"
            >
              <div className="text-center space-y-8 max-w-4xl px-4 py-12">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-20 h-20 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-2xl shadow-indigo-500/50"
                >
                  <Gamepad2 className="w-10 h-10 text-white" />
                </motion.div>
                
                <div className="space-y-3">
                  <h1 className="text-4xl font-black tracking-tighter sm:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                    NEXUS PORTAL
                  </h1>
                  <p className="text-slate-400 text-sm font-medium max-w-md mx-auto leading-relaxed">
                    Select a module to begin initialization.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-4">
                  {GAMES.map((game) => (
                    <motion.button
                      key={game.id}
                      whileHover={{ scale: 1.02, backgroundColor: 'var(--color-indigo-600)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveGame(game)}
                      className="group relative flex items-center justify-between px-6 py-4 bg-slate-900 border border-slate-800 text-white rounded-xl font-bold transition-all shadow-lg overflow-hidden text-left"
                    >
                      <div className="flex flex-col">
                        <span className="text-[10px] text-indigo-400 font-mono mb-1 uppercase opacity-70">Module ready</span>
                        <span className="text-lg tracking-tight">{game.name}</span>
                      </div>
                      <Play className="w-5 h-5 text-indigo-400 group-hover:text-white transition-colors" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.main>
          ) : (
            <motion.main 
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-hidden"
            >
              <div className="w-full h-full relative">
                <iframe 
                  style={activeGame.style} 
                  src={activeGame.url}
                  title={activeGame.name}
                  id={activeGame.id === 'casino' ? 'innerFrame' : undefined}
                  name={activeGame.id === 'casino' ? 'innerFrame' : undefined}
                  sandbox={activeGame.sandbox}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      <footer className="h-10 border-t border-slate-800 bg-slate-900 shrink-0 flex items-center justify-between px-4 text-[10px] text-slate-500 uppercase font-mono">
        <div className="flex items-center gap-4">
          <span>Status: <span className="text-emerald-500 font-bold">ONLINE</span></span>
          <span className="hidden sm:inline opacity-50">|</span>
          
          {activeGame && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setActiveGame(null)}
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 transition-colors group"
            >
              <ChevronLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Portal</span>
            </motion.button>
          )}
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">Module Loader v2.0</span>
          {activeGame && (
            <span className="text-indigo-400 font-bold">MODE: {activeGame.name}</span>
          )}
          <span className="text-slate-400">Pure HTML/JS Environment</span>
        </div>
      </footer>
    </div>
  );
}

