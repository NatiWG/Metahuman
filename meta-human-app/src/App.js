import React, { useState, useEffect } from 'react';
import { Check, Calendar, Send, Users, BookOpen, ChevronDown, ChevronUp, Clock, Sparkles } from 'lucide-react';

function App() {
  const load = (key, def) => {
    try {
      const saved = localStorage.getItem(`meta_${key}`);
      return saved ? JSON.parse(saved) : def;
    } catch { return def; }
  };

  const [day, setDay] = useState(() => load('day', 'lunes'));
  const [tasks, setTasks] = useState(() => load('tasks', {}));
  const [reflections, setReflections] = useState(() => load('reflections', {}));
  const [apps, setApps] = useState(() => load('apps', {}));
  const [contacts, setContacts] = useState(() => load('contacts', {}));
  const [week, setWeek] = useState(() => load('week', 1));
  const [calEvents, setCalEvents] = useState(() => load('calEvents', {}));
  const [showRef, setShowRef] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showData, setShowData] = useState(false);
  const [calText, setCalText] = useState('');

  const days = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

  useEffect(() => { localStorage.setItem('meta_day', JSON.stringify(day)); }, [day]);
  useEffect(() => { localStorage.setItem('meta_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('meta_reflections', JSON.stringify(reflections)); }, [reflections]);
  useEffect(() => { localStorage.setItem('meta_apps', JSON.stringify(apps)); }, [apps]);
  useEffect(() => { localStorage.setItem('meta_contacts', JSON.stringify(contacts)); }, [contacts]);
  useEffect(() => { localStorage.setItem('meta_week', JSON.stringify(week)); }, [week]);
  useEffect(() => { localStorage.setItem('meta_calEvents', JSON.stringify(calEvents)); }, [calEvents]);

  const questions = {
    lunes: { q: "Sócrates: Si la IA puede generar respuestas convincentes, ¿qué significa realmente saber algo?", c: "\"Solo sé que no sé nada\" - Sócrates" },
    martes: { q: "Kierkegaard: ¿No es en la angustia de elegir donde nos convertimos en quienes somos?", c: "\"La angustia es el vértigo de la libertad\" - Kierkegaard" },
    miércoles: { q: "Heidegger: Cuando la IA optimiza todo, ¿perdemos nuestra capacidad de ser?", c: "\"La esencia de la técnica no es nada técnico\" - Heidegger" },
    jueves: { q: "Derrida: ¿Qué pasa cuando los algoritmos replican nuestros prejuicios ocultos?", c: "\"No hay nada fuera del texto\" - Derrida" },
    viernes: { q: "Nietzsche: ¿Qué nos hace humanos: superar límites o experimentar la lucha?", c: "\"Lo que no me mata, me hace más fuerte\" - Nietzsche" },
    sábado: { q: "Deleuze: ¿Cómo usamos IA para pensar en redes sin simplificar la complejidad?", c: "\"El rizoma no tiene principio ni fin\" - Deleuze" },
    domingo: { q: "Lao Tzu: ¿Seguimos el Tao de la sabiduría o el camino fácil de la tecnología?", c: "\"El camino expresado no es el Camino eterno\" - Lao Tzu" }
  };

  const aiChallenge = {
    title: "Entrenamiento de Prompts Avanzado",
    steps: [
      "Elige un concepto filosófico complejo",
      "Escribe 3 prompts: vago, específico, detallado",
      "Compara las respuestas de Claude",
      "Identifica qué genera mejores respuestas",
      "Documenta tu fórmula ganadora"
    ]
  };

  const schedule = {
    lunes: [
      { time: '8:00-8:30', task: 'Rutina matinal', cat: 'bienestar' },
      { time: '8:30-10:00', task: 'Búsqueda y Postulaciones', cat: 'busqueda' },
      { time: '10:15-12:00', task: 'Job Tracker + Networking', cat: 'networking' },
      { time: '12:00-13:00', task: 'Aprendizaje', cat: 'aprendizaje' },
      { time: '15:00-16:00', task: 'Lectura', cat: 'aprendizaje' },
      { time: '16:00-17:30', task: 'Escritura Meta.human', cat: 'metahuman' }
    ],
    martes: [
      { time: '8:00-8:30', task: 'Rutina matinal', cat: 'bienestar' },
      { time: '8:30-10:00', task: 'Baobabs: Propuesta', cat: 'baobabs' },
      { time: '10:15-12:00', task: 'Baobabs: Clientes', cat: 'baobabs' },
      { time: '12:00-13:00', task: 'Aprendizaje', cat: 'aprendizaje' }
    ],
    miércoles: [
      { time: '8:00-8:30', task: 'Rutina matinal', cat: 'bienestar' },
      { time: '8:30-10:00', task: 'Búsqueda y Postulaciones', cat: 'busqueda' },
      { time: '10:15-12:00', task: 'Job Tracker + Networking', cat: 'networking' },
      { time: '12:00-13:00', task: 'Aprendizaje', cat: 'aprendizaje' }
    ],
    jueves: [
      { time: '8:00-8:30', task: 'Rutina matinal', cat: 'bienestar' },
      { time: '8:30-10:00', task: 'Baobabs: Estrategia', cat: 'baobabs' },
      { time: '10:15-12:00', task: 'Baobabs: Materiales', cat: 'baobabs' }
    ],
    viernes: [
      { time: '8:00-10:00', task: 'Pilates', cat: 'bienestar' },
      { time: '10:15-12:00', task: 'Búsqueda y Postulaciones', cat: 'busqueda' },
      { time: '12:00-13:00', task: 'Aprendizaje', cat: 'aprendizaje' }
    ],
    sábado: [
      { time: '10:00-11:30', task: 'Aprendizaje profundo', cat: 'aprendizaje' },
      { time: '11:45-13:00', task: 'Lectura filosófica', cat: 'aprendizaje' },
      { time: '15:00-17:00', task: 'Desafío IA', cat: 'ia' }
    ],
    domingo: [
      { time: '10:30-12:00', task: 'Lectura contemplativa', cat: 'aprendizaje' },
      { time: '12:00-13:00', task: 'Escritura libre', cat: 'metahuman' },
      { time: '15:00-16:30', task: 'Planificación semanal', cat: 'planificacion' }
    ]
  };

  const colors = {
    busqueda: 'bg-blue-100 text-blue-800',
    networking: 'bg-purple-100 text-purple-800',
    baobabs: 'bg-green-100 text-green-800',
    aprendizaje: 'bg-amber-100 text-amber-800',
    metahuman: 'bg-pink-100 text-pink-800',
    bienestar: 'bg-teal-100 text-teal-800',
    planificacion: 'bg-indigo-100 text-indigo-800',
    ia: 'bg-cyan-100 text-cyan-800',
    calendario: 'bg-orange-100 text-orange-800'
  };

  const parseCalendar = () => {
    if (!calText.trim()) return;
    const lines = calText.trim().split('\n');
    const events = [];
    lines.forEach(line => {
      const match = line.match(/(.+?)\s+(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/i);
      if (match) {
        events.push({
          title: match[1].trim(),
          startHour: parseInt(match[2]),
          startMin: parseInt(match[3]),
          endHour: parseInt(match[4]),
          endMin: parseInt(match[5])
        });
      }
    });
    setCalEvents(prev => ({ ...prev, [day]: events }));
    setCalText('');
  };

  const toggle = (d, i) => {
    const key = `${d}-${i}`;
    setTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getProgress = (d) => {
    const total = schedule[d].length;
    const done = schedule[d].filter((_, i) => tasks[`${d}-${i}`]).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  const weekProg = () => {
    let total = 0, done = 0;
    days.forEach(d => {
      const p = getProgress(d);
      total += p.total;
      done += p.done;
    });
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  const exportData = () => {
    let csv = "data:text/csv;charset=utf-8,";
    csv += "POSTULACIONES\nDía,Postulación\n";
    Object.entries(apps).forEach(([d, a]) => {
      if (a?.trim()) {
        a.split('\n').filter(l => l.trim()).forEach(app => {
          csv += `${d},"${app}"\n`;
        });
      }
    });
    csv += "\n\nCONTACTOS\nDía,Contacto\n";
    Object.entries(contacts).forEach(([d, c]) => {
      if (c?.trim()) {
        c.split('\n').filter(l => l.trim()).forEach(cont => {
          csv += `${d},"${cont}"\n`;
        });
      }
    });
    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = `meta_human_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const q = questions[day];
  const wp = weekProg();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Meta.human</h1>
              <p className="text-gray-600">Mi plan de crecimiento y propósito</p>
            </div>
            <Calendar className="w-12 h-12 text-purple-600" />
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-green-800">💾 Datos guardados automáticamente</p>
          </div>

          <div className="mb-4">
            <label className="text-sm font-semibold mr-2">Semana:</label>
            <select value={week} onChange={(e) => setWeek(parseInt(e.target.value))} className="px-3 py-2 border-2 rounded-lg">
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(w => <option key={w} value={w}>Semana {w}</option>)}
            </select>
          </div>
          
          <div className="bg-purple-100 rounded-xl p-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-semibold">Progreso Semanal</span>
              <span className="text-sm font-bold text-purple-700">{wp.pct}%</span>
            </div>
            <div className="w-full bg-white rounded-full h-3">
              <div className="bg-purple-600 h-full rounded-full transition-all" style={{ width: `${wp.pct}%` }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Send className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="text-sm">Postulaciones</p>
                  <p className="text-2xl font-bold">
                    {Object.values(apps).reduce((t, v) => t + (v ? v.split('\n').filter(l => l.trim()).length : 0), 0)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="text-sm">Contactos</p>
                  <p className="text-2xl font-bold">
                    {Object.values(contacts).reduce((t, v) => t + (v ? v.split('\n').filter(l => l.trim()).length : 0), 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowData(!showData)} className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600">
              {showData ? '📊 Ocultar' : '📊 Ver Datos'}
            </button>
            <button onClick={exportData} className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600">
              📥 Exportar
            </button>
          </div>
        </div>

        {showData && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">📊 Datos Completos</h2>
            <div className="mb-6">
              <h3 className="text-lg font-bold mb-2 text-blue-700">Postulaciones</h3>
              <div className="bg-blue-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                {Object.entries(apps).length === 0 || Object.values(apps).every(v => !v?.trim()) ? (
                  <p className="text-gray-500 text-center">No hay postulaciones registradas</p>
                ) : (
                  Object.entries(apps).map(([d, a]) => {
                    if (!a?.trim()) return null;
                    return (
                      <div key={d} className="mb-3 bg-white p-3 rounded-lg">
                        <p className="font-bold capitalize text-blue-800">{d}</p>
                        {a.split('\n').filter(l => l.trim()).map((app, i) => (
                          <p key={i} className="text-sm ml-2 mt-1">• {app}</p>
                        ))}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2 text-purple-700">Contactos</h3>
              <div className="bg-purple-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                {Object.entries(contacts).length === 0 || Object.values(contacts).every(v => !v?.trim()) ? (
                  <p className="text-gray-500 text-center">No hay contactos registrados</p>
                ) : (
                  Object.entries(contacts).map(([d, c]) => {
                    if (!c?.trim()) return null;
                    return (
                      <div key={d} className="mb-3 bg-white p-3 rounded-lg">
                        <p className="font-bold capitalize text-purple-800">{d}</p>
                        {c.split('\n').filter(l => l.trim()).map((cont, i) => (
                          <p key={i} className="text-sm ml-2 mt-1">• {cont}</p>
                        ))}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        <div className="bg-cyan-50 border-2 border-cyan-200 rounded-2xl p-6 mb-6">
          <button onClick={() => setShowAI(!showAI)} className="w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-cyan-600" />
              <div className="text-left">
                <h3 className="font-bold">Desafío IA - Semana {week}</h3>
                <p className="text-sm text-cyan-700">{aiChallenge.title}</p>
              </div>
            </div>
            {showAI ? <ChevronUp /> : <ChevronDown />}
          </button>
          {showAI && (
            <div className="mt-4 pt-4 border-t-2">
              <h4 className="font-bold mb-2">📋 Pasos:</h4>
              <ol className="space-y-2">
                {aiChallenge.steps.map((s, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold text-cyan-600">{i+1}.</span>
                    <span className="text-sm">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="grid grid-cols-7 gap-2">
            {days.map(d => {
              const p = getProgress(d);
              return (
                <button key={d} onClick={() => setDay(d)} className={`p-2 rounded-xl text-xs font-semibold transition-all ${day === d ? 'bg-purple-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <div className="capitalize">{d.slice(0,3)}</div>
                  <div className="mt-1">{p.done}/{p.total}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <button onClick={() => setShowRef(!showRef)} className="w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-amber-600" />
              <h3 className="font-bold">Reflexión Filosófica del Día</h3>
            </div>
            {showRef ? <ChevronUp /> : <ChevronDown />}
          </button>
          {showRef && (
            <div className="mt-4 pt-4 border-t-2">
              <p className="italic mb-2 text-gray-700 font-medium">{q.q}</p>
              <p className="text-sm bg-amber-50 p-3 rounded-lg mb-3 border-l-4 border-amber-400">💭 {q.c}</p>
              <textarea
                value={reflections[day] || ''}
                onChange={(e) => setReflections(prev => ({...prev, [day]: e.target.value}))}
                className="w-full p-4 border-2 rounded-lg focus:border-amber-500 focus:outline-none"
                rows="4"
                placeholder="Escribe tu reflexión aquí..."
              />
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-blue-600" />
              Postulaciones hoy
            </h3>
            <textarea
              value={apps[day] || ''}
              onChange={(e) => setApps(prev => ({...prev, [day]: e.target.value}))}
              className="w-full p-3 border-2 rounded-lg focus:border-blue-500 focus:outline-none"
              rows="3"
              placeholder="Ej: Product Manager - Empresa ABC&#10;Senior Analyst - Empresa XYZ"
            />
            <p className="text-xs text-gray-600 mt-2">
              {apps[day]?.split('\n').filter(l => l.trim()).length > 0
                ? `${apps[day].split('\n').filter(l => l.trim()).length} registrada(s)`
                : 'Una postulación por línea'}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Contactos hoy
            </h3>
            <textarea
              value={contacts[day] || ''}
              onChange={(e) => setContacts(prev => ({...prev, [day]: e.target.value}))}
              className="w-full p-3 border-2 rounded-lg focus:border-purple-500 focus:outline-none"
              rows="3"
              placeholder="Ej: María López - LinkedIn&#10;Juan Pérez - Email"
            />
            <p className="text-xs text-gray-600 mt-2">
              {contacts[day]?.split('\n').filter(l => l.trim()).length > 0
                ? `${contacts[day].split('\n').filter(l => l.trim()).length} registrado(s)`
                : 'Un contacto por línea'}
            </p>
          </div>
        </div>

        <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-6 mb-6">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-orange-600" />
            Sincronizar Calendario
          </h3>
          <p className="text-sm mb-2 text-orange-800">Formato: Nombre evento HH:MM-HH:MM</p>
          <p className="text-xs bg-orange-100 p-2 rounded mb-3 font-mono">Reunión equipo 14:00-15:00<br />Dentista 16:30-17:00</p>
          <textarea
            value={calText}
            onChange={(e) => setCalText(e.target.value)}
            placeholder="Pega tus eventos aquí..."
            className="w-full p-3 border-2 rounded-lg mb-3 focus:border-orange-500 focus:outline-none"
            rows="3"
          />
          <button onClick={parseCalendar} className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-all">
            📅 Sincronizar Eventos
          </button>
          {calEvents[day] && calEvents[day].length > 0 && (
            <p className="text-sm mt-3 text-green-700 font-semibold">✅ {calEvents[day].length} eventos sincronizados</p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 capitalize flex items-center gap-2">
            <Clock className="w-7 h-7 text-purple-600" />
            {day}
          </h2>
          <div className="space-y-3">
            {(calEvents[day] || []).map((evt, i) => (
              <div key={`cal-${i}`} className={`border-2 rounded-xl p-4 ${colors.calendario} ring-2 ring-orange-400`}>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-semibold">{evt.startHour}:{String(evt.startMin).padStart(2,'0')}-{evt.endHour}:{String(evt.endMin).padStart(2,'0')}</span>
                  <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded-full">📅 Calendario</span>
                </div>
                <p className="font-medium">{evt.title}</p>
              </div>
            ))}
            {schedule[day].map((item, i) => {
              const done = tasks[`${day}-${i}`];
              return (
                <div key={i} className={`border-2 rounded-xl p-4 ${colors[item.cat]} ${done ? 'opacity-60' : ''} transition-all`}>
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggle(day, i)} className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-green-500 border-green-500' : 'border-gray-400 hover:border-gray-600'}`}>
                      {done && <Check className="w-4 h-4 text-white" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-semibold">{item.time}</span>
                      </div>
                      <p className={done ? 'line-through' : 'font-medium'}>{item.task}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
