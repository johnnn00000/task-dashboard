import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon } from '@heroicons/react/24/outline';

import { TaskProvider } from './context/TaskContext';
import { TagProvider } from './context/TagContext';
import { ListProvider } from './context/ListContext';

import GlobalTaskForm from './features/tasks/components/GlobalTaskForm';
import TaskBoard from './features/lists/components/TaskBoard';

function App() {
  const [showInput, setShowInput] = useState(false);

  return (
    <TaskProvider>
      <TagProvider>
        <ListProvider>
          <div className="App min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex flex-col items-center py-12 px-4" data-testid="app">
            <div className="w-full max-w-6xl">
              <motion.div 
                className="mb-6 bg-white rounded-2xl shadow-soft p-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                data-testid="app-header"
              >
                <div className="flex justify-between items-center mb-6">
                  <h1 className="text-3xl font-bold text-neutral-800 tracking-tight">Task Dashboard</h1>
                  <div className="hidden h-14 w-20 shrink-0 min-[480px]:block sm:h-20 sm:w-28" aria-hidden="true">
                    <svg viewBox="0 0 112 80" className="h-full w-full">
                      <circle cx="61" cy="40" r="29" fill="#f0f9ff" />
                      <ellipse
                        cx="61"
                        cy="40"
                        rx="43"
                        ry="19"
                        fill="none"
                        stroke="#bae6fd"
                        strokeWidth="1.5"
                        transform="rotate(-24 61 40)"
                      />
                      <g transform="rotate(8 61 40)">
                        <rect x="43" y="24" width="36" height="32" rx="9" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1.5" />
                        <path d="M51 34h17M51 40h12M51 46h8" stroke="#38bdf8" strokeLinecap="round" strokeWidth="2" />
                      </g>
                      <circle cx="88" cy="23" r="5" fill="#e879f9" />
                      <circle cx="34" cy="56" r="3" fill="#0ea5e9" />
                    </svg>
                  </div>
                  {/* Stats will be displayed from TaskContext */}
                </div>
                
                <AnimatePresence>
                  {showInput ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                      data-testid="task-form-container"
                    >
                      <GlobalTaskForm onCancel={() => setShowInput(false)} />
                    </motion.div>
                  ) : (
                    <motion.button
                      className="flex items-center justify-center w-full py-3 px-4 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-colors"
                      onClick={() => setShowInput(true)}
                      whileTap={{ scale: 0.97 }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      data-testid="show-task-form-button"
                    >
                      <PlusIcon className="h-5 w-5 mr-2" />
                      Add New Task
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
              
              {/* The TaskBoard component now manages all task lists */}
              <TaskBoard />
            </div>
          </div>
        </ListProvider>
      </TagProvider>
    </TaskProvider>
  );
}

export default App;
