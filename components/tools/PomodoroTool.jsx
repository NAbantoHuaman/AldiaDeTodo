'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Plus, Trash2, CheckCircle2, Volume2, VolumeX } from 'lucide-react';

const MODES = [
  { id: 'pomodoro', label: 'Pomodoro (25m)', minutes: 25, isFocus: true },
  { id: 'deep', label: 'Deep Work (50m)', minutes: 50, isFocus: true },
  { id: 'short', label: 'Descanso (5m)', minutes: 5, isFocus: false },
  { id: 'long', label: 'Descanso largo (15m)', minutes: 15, isFocus: false },
];

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // Ignore audio context restriction
  }
}

export default function PomodoroTool() {
  const [modeId, setModeId] = useState('pomodoro');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const currentMode = MODES.find((m) => m.id === modeId) || MODES[0];

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('aldiadetodo_pomodoro_tasks');
      const savedSessions = localStorage.getItem('aldiadetodo_pomodoro_sessions');
      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedSessions) setCompletedSessions(parseInt(savedSessions, 10) || 0);
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('aldiadetodo_pomodoro_tasks', JSON.stringify(tasks));
    } catch {
      // Ignore
    }
  }, [tasks]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (soundOn) playBeep();
          if (currentMode.isFocus) {
            setCompletedSessions((c) => {
              const next = c + 1;
              try {
                localStorage.setItem('aldiadetodo_pomodoro_sessions', String(next));
              } catch {}
              return next;
            });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, soundOn, currentMode]);

  const switchMode = (m) => {
    setRunning(false);
    setModeId(m.id);
    setSecondsLeft(m.minutes * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(currentMode.minutes * 60);
  };

  const addTask = (e) => {
    e.preventDefault();
    const text = newTask.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const totalSecs = currentMode.minutes * 60;
  const pct = totalSecs > 0 ? ((totalSecs - secondsLeft) / totalSecs) * 100 : 0;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Timer */}
        <div className="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-8 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => switchMode(m)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  modeId === m.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="text-6xl md:text-8xl font-black font-outfit tracking-tight mb-6 tabular-nums">
            {mins}:{secs}
          </div>

          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden mb-8">
            <div
              style={{ width: `${pct}%` }}
              className="h-full bg-indigo-500 transition-all duration-500"
            />
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400 hover:text-white transition cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="w-4 h-4" /> Pausar
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Iniciar
                </>
              )}
            </button>

            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reiniciar temporizador"
              className="p-4 rounded-2xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? 'Silenciar alerta' : 'Activar alerta'}
              className="p-4 rounded-2xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Bloques de enfoque completados hoy/sesión:{' '}
            <strong className="text-indigo-400">{completedSessions}</strong>
          </p>
        </div>

        {/* Task List */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-600">
            Lista de tareas de la sesión
          </h3>

          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Ej: Terminar informe trimestral..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              aria-label="Añadir tarea"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {tasks.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">
              Añade una o dos tareas clave para mantener el foco durante este bloque.
            </p>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {tasks.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(t.id)}
                    className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 ${
                        t.done ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        t.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                      }`}
                    >
                      {t.text}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTask(t.id)}
                    className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                    aria-label="Eliminar tarea"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
