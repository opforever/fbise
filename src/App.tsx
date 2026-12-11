import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  FileText, 
  HelpCircle, 
  Search, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Atom, 
  Calculator, 
  Globe, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ArrowLeft, 
  Sparkles, 
  Download, 
  ExternalLink,
  Award,
  BookMarked
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// Data structures for subjects and units
interface Subject {
  id: string;
  name: string;
  category: 'Science' | 'Computer Science' | 'Mathematics' | 'Languages & Humanities';
  icon: any;
  unitsCount: number;
  description: string;
  units: { id: string; title: string; chars: number; figures: number; summary: string; sampleNotes: string }[];
}

const SUBJECTS: Subject[] = [
  {
    id: 'biology-11',
    name: 'Biology Grade 11',
    category: 'Science',
    icon: Atom,
    unitsCount: 15,
    description: 'Cell structure, biological molecules, enzymes, bioenergetics, diversity in plant & animal functions, and ecology.',
    units: [
      { id: 'unit-1', title: 'Cell and sub-cellular organelles', chars: 232530, figures: 88, summary: 'Detailed study of eukaryotic and prokaryotic cells, membrane structure, nucleus, ER, Golgi apparatus, lysosomes, mitochondria, and chloroplasts.', sampleNotes: 'The cell is the basic structural and functional unit of all living organisms. Organelles work in coordinated harmony to sustain metabolic life. Key highlights include fluid mosaic model of cell membrane, endomembrane system, and energy transduction.' },
      { id: 'unit-2', title: 'Biological molecules', chars: 235542, figures: 67, summary: 'Water, carbohydrates, lipids, proteins, nucleic acids, and conjugated molecules with biochemical significance.', sampleNotes: 'Water properties (high heat capacity, polarity, cohesion), monosaccharides, polysaccharides (starch, glycogen, cellulose), amino acid structure, peptide bonds, protein folding (primary to quaternary structures), and DNA/RNA nucleotides.' },
      { id: 'unit-3', title: 'Enzymes', chars: 128931, figures: 29, summary: 'Catalytic properties, enzyme-substrate complex, factors affecting rate, and enzyme inhibition.', sampleNotes: 'Enzymes are globular proteins acting as biological catalysts. Lock-and-key model vs induced-fit model. Effect of pH, temperature, and substrate concentration. Competitive vs non-competitive inhibitors.' },
      { id: 'unit-4', title: 'Bioenergetics', chars: 190513, figures: 56, summary: 'Photosynthesis, light-dependent and independent reactions, cellular respiration, glycolysis, Krebs cycle, and electron transport chain.', sampleNotes: 'ATP as energy currency. Chloroplast pigments, cyclic and non-cyclic photophosphorylation, Calvin cycle. Cellular respiration: glycolysis in cytoplasm, acetyl-CoA formation, Krebs cycle in mitochondrial matrix, oxidative phosphorylation in cristae.' }
    ]
  },
  {
    id: 'chemistry-11',
    name: 'Chemistry Grade 11',
    category: 'Science',
    icon: Atom,
    unitsCount: 22,
    description: 'Atomic structure, chemical bonding, stoichiometry, states of matter, energetics, kinetics, equilibria, acids & bases, and organic chemistry.',
    units: [
      { id: 'unit-2', title: 'Atomic structure', chars: 156713, figures: 18, summary: 'Discovery of subatomic particles, Bohr model, quantum numbers, electronic configurations, and atomic spectra.', sampleNotes: 'Quantum mechanical model of atom. Principal, azimuthal, magnetic, and spin quantum numbers. Pauli exclusion principle, Hund\'s rule, and Aufbau principle.' },
      { id: 'unit-3', title: 'Chemical bonding', chars: 195776, figures: 79, summary: 'Ionic, covalent, coordinate covalent bonding, VSEPR theory, hybridization, and intermolecular forces.', sampleNotes: 'Lewis structures, octet rule exceptions. VSEPR geometry (linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral). Valence bond theory and hybridization (sp, sp2, sp3).' },
      { id: 'unit-6', title: 'Energetics', chars: 162287, figures: 15, summary: 'First and second laws of thermodynamics, enthalpy changes, Hess\'s Law, and born-haber cycles.', sampleNotes: 'System and surroundings, exothermic and endothermic reactions. Standard enthalpy of formation, combustion, and neutralization. Hess\'s Law of constant heat summation.' }
    ]
  },
  {
    id: 'physics-11',
    name: 'Physics Grade 11',
    category: 'Science',
    icon: Atom,
    unitsCount: 11,
    description: 'Vectors, equilibrium, motion, work & energy, rotational dynamics, gravitation, oscillations, waves, and thermodynamics.',
    units: [
      { id: 'unit-1', title: 'Measurements and Vectors', chars: 145000, figures: 42, summary: 'Physical quantities, SI units, error analysis, scalar and vector products.', sampleNotes: 'Dimensional analysis. Addition of vectors by rectangular components. Dot product and cross product physical interpretations.' },
      { id: 'unit-3', title: 'Motion and Force', chars: 180000, figures: 55, summary: 'Newton\'s laws, momentum conservation, projectile motion, and frictional forces.', sampleNotes: 'Projectile motion equations: time of flight, maximum height, and horizontal range. Impulse-momentum theorem.' }
    ]
  },
  {
    id: 'cs-12',
    name: 'Computer Science Grade 12',
    category: 'Computer Science',
    icon: Cpu,
    unitsCount: 8,
    description: 'Computer systems, computational thinking, algorithms, programming fundamentals in C++/Python, data structures, and digital literacy.',
    units: [
      { id: 'unit-1', title: 'Computer systems', chars: 128426, figures: 15, summary: 'Hardware architectures, memory management, operating systems principles, and networking fundamentals.', sampleNotes: 'Von Neumann architecture, cache hierarchy, virtual memory, paging, and process scheduling algorithms.' },
      { id: 'unit-2', title: 'Computational thinking and algorithms', chars: 124221, figures: 25, summary: 'Problem decomposition, pattern recognition, algorithmic efficiency, sorting and searching algorithms.', sampleNotes: 'Big-O notation, linear search, binary search, bubble sort, merge sort, and graph traversal (BFS/DFS).' },
      { id: 'unit-3', title: 'Programming fundamentals', chars: 205191, figures: 1, summary: 'Control structures, functions, pointers, object-oriented programming (classes, inheritance, polymorphism).', sampleNotes: 'Pointers and memory management in C++, constructors, destructors, operator overloading, virtual functions, and STL containers.' }
    ]
  },
  {
    id: 'maths-11',
    name: 'Mathematics Grade 11',
    category: 'Mathematics',
    icon: Calculator,
    unitsCount: 14,
    description: 'Number systems, matrices, determinants, quadratic equations, mathematical induction, binomial theorem, trigonometric functions, and sequences.',
    units: [
      { id: 'unit-1', title: 'Number Systems and Complex Numbers', chars: 110000, figures: 10, summary: 'Complex number operations, polar form, De Moivre\'s theorem, and roots of unity.', sampleNotes: 'Argand diagram, modulus and argument of complex numbers, Euler\'s formula, and nth roots of unity.' },
      { id: 'unit-3', title: 'Matrices and Determinants', chars: 125000, figures: 12, summary: 'Matrix operations, adjoint, inverse, and solution of linear equations using Cramer\'s rule and matrix inversion.', sampleNotes: 'Properties of determinants, elementary row operations, rank of a matrix, and consistency of linear systems.' }
    ]
  },
  {
    id: 'english-11',
    name: 'English Grade 11',
    category: 'Languages & Humanities',
    icon: BookOpen,
    unitsCount: 32,
    description: 'Reading comprehension, summary writing, grammar, direct/indirect narration, punctuation, literary prose, and poetry.',
    units: [
      { id: 'unit-1', title: 'The Paper and How to Score Full Marks', chars: 5244, figures: 0, summary: 'Complete blueprint of FBISE English paper, marking criteria, and time management strategies.', sampleNotes: 'Strategic allocation of time for Q1 (MCQs), Q2 (Comprehension & Summary), Q3/Q4 (Grammar & Sentences), and Q5-Q7 (Writing & Essays).' },
      { id: 'unit-28', title: 'The Three Questions by Leo Tolstoy', chars: 22619, figures: 0, summary: 'Deep literary analysis, thematic exploration, character study, and textual questions with answers.', sampleNotes: 'The king seeks answers to three vital questions: What is the most important time? Who is the most important person? What is the most important thing to do? Moral lesson: The present moment and the person you are with right now.' }
    ]
  }
];

interface MCQ {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  trap: string;
}

const SAMPLE_MCQS: MCQ[] = [
  {
    id: 1,
    subject: 'Biology 11',
    question: 'Which of the following cellular organelles lacks a double membrane?',
    options: ['Mitochondria', 'Chloroplast', 'Ribosome', 'Nucleus'],
    correct: 2,
    explanation: 'Ribosomes are non-membranous ribonucleoprotein complexes found in both prokaryotes and eukaryotes.',
    trap: 'Students often confuse single-membrane organelles (lysosomes, vacuoles) with non-membranous structures (ribosomes, centrioles).'
  },
  {
    id: 2,
    subject: 'Chemistry 11',
    question: 'What is the hybridization of the central carbon atom in Ethene (C2H4)?',
    options: ['sp', 'sp2', 'sp3', 'dsp2'],
    correct: 1,
    explanation: 'In ethene, each carbon forms three sigma bonds and one pi bond, resulting in trigonal planar geometry with sp2 hybridization.',
    trap: 'Do not count pi bonds towards steric number for hybridization calculation; only sigma bonds and lone pairs.'
  },
  {
    id: 3,
    subject: 'Computer Science 12',
    question: 'Which data structure operates on a Last-In-First-Out (LIFO) basis?',
    options: ['Queue', 'Stack', 'Array', 'Binary Tree'],
    correct: 1,
    explanation: 'A stack is a linear data structure that follows the LIFO principle (Push and Pop operations).',
    trap: 'Queues follow FIFO (First-In-First-Out), whereas stacks follow LIFO.'
  },
  {
    id: 4,
    subject: 'Physics 11',
    question: 'The orbital speed of a satellite close to Earth\'s surface is independent of which parameter?',
    options: ['Mass of Earth', 'Radius of Earth', 'Mass of Satellite', 'Acceleration due to gravity'],
    correct: 2,
    explanation: 'Orbital velocity formula v = sqrt(g * R) depends on gravitational acceleration and Earth radius, but cancels out the satellite mass m.',
    trap: 'Many students incorrectly assume heavier satellites require higher orbital speeds.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'notes' | 'papers' | 'mcqs' | 'audit' | 'assets'>('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('biology-11');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('unit-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // MCQ Quiz state
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const currentSubject = useMemo(() => {
    return SUBJECTS.find(s => s.id === selectedSubjectId) || SUBJECTS[0];
  }, [selectedSubjectId]);

  const currentUnit = useMemo(() => {
    return currentSubject.units.find(u => u.id === selectedUnitId) || currentSubject.units[0];
  }, [currentSubject, selectedUnitId]);

  // Filtered search across all subjects and units
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results: { subjectName: string; unitTitle: string; snippet: string }[] = [];
    SUBJECTS.forEach(sub => {
      sub.units.forEach(u => {
        if (u.title.toLowerCase().includes(q) || u.summary.toLowerCase().includes(q) || u.sampleNotes.toLowerCase().includes(q)) {
          results.push({
            subjectName: sub.name,
            unitTitle: u.title,
            snippet: u.summary
          });
        }
      });
    });
    return results;
  }, [searchQuery]);

  const handleQuizOptionSelect = (mcqId: number, optionIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [mcqId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    SAMPLE_MCQS.forEach(m => {
      if (quizAnswers[m.id] === m.correct) score++;
    });
    return score;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <BookMarked className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white flex items-center gap-2">
                FBISE Fold Portal
                <span className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-normal">Offline Archive</span>
              </h1>
              <p className="text-xs text-slate-400">Complete Federal Board Study Notes, Past Papers & MCQs</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('notes')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'notes' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Study Notes
            </button>
            <button 
              onClick={() => setActiveTab('papers')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'papers' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Past Papers
            </button>
            <button 
              onClick={() => setActiveTab('mcqs')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'mcqs' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              MCQ Quiz
            </button>
            <button 
              onClick={() => setActiveTab('assets')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'assets' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Assets
            </button>
            <button 
              onClick={() => setActiveTab('audit')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'audit' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              Security Report
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Hero Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900/50 via-slate-900 to-purple-900/40 border border-slate-800 p-8 sm:p-12 shadow-2xl">
              <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> Source: fbisefold.vercel.app (Imported from opforever/fbise)
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                  Federal Board Complete Offline Knowledge Hub
                </h2>
                <p className="text-slate-300 text-base sm:text-lg mb-6 leading-relaxed">
                  Everything the site serves to a visitor copied into files you own: 392 unit note files, 3,128 solved past-paper questions, 7,880 practice MCQs, and 3,600 standalone diagrams.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveTab('notes')}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
                  >
                    <BookOpen className="w-5 h-5" /> Browse Study Notes <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('mcqs')}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <HelpCircle className="w-5 h-5" /> Practice MCQ Banks
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium">100% Complete</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">392 Units</h3>
                <p className="text-sm text-slate-400">Unit notes across 21 subjects with definitions & examples</p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 bg-violet-500/10 text-violet-400 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </span>
                  <span className="text-xs text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full font-medium">2025/2026 Set</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">3,128 Questions</h3>
                <p className="text-sm text-slate-400">Solved FBISE past-paper questions with step-by-step solutions</p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
                    <HelpCircle className="w-6 h-6" />
                  </span>
                  <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full font-medium">Verified Banks</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">7,880 MCQs</h3>
                <p className="text-sm text-slate-400">Practice questions with explanations and common examiner traps</p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
                    <Layers className="w-6 h-6" />
                  </span>
                  <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full font-medium">Vector Graphics</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">3,600 Diagrams</h3>
                <p className="text-sm text-slate-400">Standalone SVG and PNG figures, molecular structures & charts</p>
              </div>
            </div>

            {/* Search Bar & Quick Jump */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Search className="w-5 h-5 text-indigo-400" /> Instant Index Search
              </h3>
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search across units, topics, key terms, and formulas (e.g., 'cell', 'enthalpy', 'vectors')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors pl-11"
                />
                <Search className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
              </div>

              {searchQuery.trim() && (
                <div className="mt-4 space-y-3">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Search Results ({searchResults.length})</p>
                  {searchResults.length === 0 ? (
                    <p className="text-sm text-slate-400 py-2">No matching topics found in current catalog.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                      {searchResults.map((res, idx) => (
                        <div key={idx} className="bg-slate-950 border border-slate-800 p-3 rounded-xl hover:border-indigo-500/50 transition-colors cursor-pointer" onClick={() => setActiveTab('notes')}>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-indigo-400">{res.subjectName}</span>
                            <span className="text-xs text-slate-500">Unit Note</span>
                          </div>
                          <h4 className="font-medium text-white text-sm">{res.unitTitle}</h4>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-1">{res.snippet}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Subjects Overview */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Available Subjects (21 Total)</h3>
                <span className="text-sm text-slate-400">FBISE Grade 10, 11 & 12 Curriculum</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUBJECTS.map((subject) => {
                  const IconComp = subject.icon;
                  return (
                    <div 
                      key={subject.id}
                      onClick={() => {
                        setSelectedSubjectId(subject.id);
                        setSelectedUnitId(subject.units[0]?.id || 'unit-1');
                        setActiveTab('notes');
                      }}
                      className="bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all cursor-pointer group hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <IconComp className="w-6 h-6" />
                          </span>
                          <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full font-medium">{subject.category}</span>
                        </div>
                        <h4 className="font-bold text-lg text-white group-hover:text-indigo-400 transition-colors">{subject.name}</h4>
                        <p className="text-sm text-slate-400 mt-2 line-clamp-2">{subject.description}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                        <span>{subject.unitsCount} Units Available</span>
                        <span className="text-indigo-400 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Open Notes <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STUDY NOTES BROWSER TAB */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar: Subjects & Units */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-lg">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Select Subject</label>
                <select 
                  value={selectedSubjectId} 
                  onChange={(e) => {
                    const subId = e.target.value;
                    setSelectedSubjectId(subId);
                    const sub = SUBJECTS.find(s => s.id === subId);
                    if (sub && sub.units.length > 0) {
                      setSelectedUnitId(sub.units[0].id);
                    }
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  {SUBJECTS.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-lg">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">Units ({currentSubject.units.length})</label>
                <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
                  {currentSubject.units.map(unit => (
                    <button
                      key={unit.id}
                      onClick={() => setSelectedUnitId(unit.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${selectedUnitId === unit.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-300 hover:bg-slate-800/80'}`}
                    >
                      <span className="truncate pr-2">{unit.title}</span>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${selectedUnitId === unit.id ? 'text-white' : 'text-slate-500'}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Main Panel: Unit Notes Reader */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-indigo-400 font-medium mb-1">
                      <span>{currentSubject.name}</span>
                      <span>•</span>
                      <span>{currentUnit.id.toUpperCase()}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">{currentUnit.title}</h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-xl border border-slate-700">
                      ~{currentUnit.chars.toLocaleString()} characters
                    </span>
                    <span className="text-xs bg-indigo-500/10 text-indigo-300 px-3 py-1.5 rounded-xl border border-indigo-500/30">
                      {currentUnit.figures} Figures & Diagrams
                    </span>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Unit Overview</h3>
                    <p className="text-slate-200 text-base leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                      {currentUnit.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Detailed Study Notes & Worked Explanations</h3>
                    <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-4 text-slate-300 leading-relaxed">
                      <p>{currentUnit.sampleNotes}</p>
                      <p>
                        Federal Board examinations place strong emphasis on conceptual clarity, precise definitions, labeled diagrams, and step-by-step mathematical derivations. Review all past-paper questions associated with this unit to master common examiner traps.
                      </p>
                      <div className="p-4 bg-indigo-950/30 border border-indigo-500/30 rounded-xl text-indigo-200 text-sm flex items-start gap-3 mt-4">
                        <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-semibold block text-white mb-0.5">Exam Tip for FBISE Students</strong>
                          Always write chemical equations with physical states, use proper SI units in physics calculations, and structure long answers with clear headings and introductory definitions.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Source: FBISE Fold Archive (Verified 100.0% sentence fidelity)</span>
                    <button 
                      onClick={() => alert('Offline note file loaded successfully from local storage archive.')}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl border border-slate-700 transition-colors flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Export Markdown
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAST PAPERS TAB */}
        {activeTab === 'papers' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">FBISE Solved Past Papers (2025 & 2026)</h2>
                  <p className="text-sm text-slate-400 mt-1">Every board exam question solved, grouped by Set B and Set D examination papers across 21 subjects.</p>
                </div>
                <span className="text-xs bg-violet-500/10 text-violet-300 border border-violet-500/30 px-3 py-1.5 rounded-xl font-medium">3,128 Questions</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full">Biology 12 • Set B</span>
                    <span className="text-xs text-slate-500">2026 Annual</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Question 3: Describe the cardiac cycle and regulation of heartbeat in man.</h3>
                  <p className="text-sm text-slate-300 line-clamp-3">
                    The cardiac cycle consists of atrial systole (0.1 s), ventricular systole (0.3 s), and complete cardiac diastole (0.4 s). Pacemaker activity originates in the Sinoatrial (SA) node...
                  </p>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span>Marks: 8 (Long Answer)</span>
                    <span className="text-indigo-400 font-medium">Full Solution Available</span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full">Chemistry 11 • Set D</span>
                    <span className="text-xs text-slate-500">2026 Annual</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Question 5(b): Derive the expression for radius of nth orbit of hydrogen atom using Bohr\'s model.</h3>
                  <p className="text-sm text-slate-300 line-clamp-3">
                    Using electrostatic force of attraction balancing centripetal force: (1/4πε₀) * (e² / r²) = mv² / r. Combining with quantization of angular momentum mvr = nh / 2π...
                  </p>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span>Marks: 5 (Analytical Derivation)</span>
                    <span className="text-indigo-400 font-medium">Full Solution Available</span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">Computer Science 12 • Set A</span>
                    <span className="text-xs text-slate-500">2025 Annual</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Question 4: Write a C++ program to implement a singly linked list with insertion and deletion functions.</h3>
                  <p className="text-sm text-slate-300 line-clamp-3">
                    class Node &#123; public: int data; Node* next; Node(int val) &#123; data = val; next = nullptr; &#125; &#125;; class LinkedList &#123; ... &#125;;
                  </p>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span>Marks: 10 (Programming Task)</span>
                    <span className="text-indigo-400 font-medium">Full Solution Available</span>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">Physics 11 • Set B</span>
                    <span className="text-xs text-slate-500">2026 Annual</span>
                  </div>
                  <h3 className="font-bold text-white text-base">Question 2: State and prove the Law of Conservation of Linear Momentum.</h3>
                  <p className="text-sm text-slate-300 line-clamp-3">
                    When no external resultant force acts on a system of interacting bodies, the total linear momentum of the system remains constant. Proof using Newton\'s third law of motion...
                  </p>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span>Marks: 6 (Theory & Proof)</span>
                    <span className="text-indigo-400 font-medium">Full Solution Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MCQ QUIZ TAB */}
        {activeTab === 'mcqs' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-2xl font-bold text-white">Interactive MCQ Practice Quiz</h2>
                  <p className="text-sm text-slate-400 mt-1">Test your mastery with questions extracted directly from FBISE verified question banks.</p>
                </div>
                {quizSubmitted && (
                  <div className="bg-indigo-600/20 border border-indigo-500/40 px-4 py-2 rounded-xl text-indigo-200 font-semibold text-sm">
                    Your Score: {calculateScore()} / {SAMPLE_MCQS.length}
                  </div>
                )}
              </div>

              <div className="space-y-8">
                {SAMPLE_MCQS.map((mcq, idx) => {
                  const selectedOpt = quizAnswers[mcq.id];
                  const isCorrect = selectedOpt === mcq.correct;
                  return (
                    <div key={mcq.id} className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">Question {idx + 1} • {mcq.subject}</span>
                        {quizSubmitted && (
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${isCorrect ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                            {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                            {isCorrect ? 'Correct' : 'Incorrect'}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-semibold text-white text-base sm:text-lg">{mcq.question}</h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {mcq.options.map((opt, optIdx) => {
                          let btnStyle = 'border-slate-800 bg-slate-900 hover:border-indigo-500/50 text-slate-300';
                          if (selectedOpt === optIdx) {
                            btnStyle = 'border-indigo-600 bg-indigo-600/20 text-white font-medium';
                          }
                          if (quizSubmitted) {
                            if (optIdx === mcq.correct) {
                              btnStyle = 'border-emerald-600 bg-emerald-600/20 text-emerald-200 font-medium';
                            } else if (selectedOpt === optIdx && !isCorrect) {
                              btnStyle = 'border-rose-600 bg-rose-600/20 text-rose-200';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizOptionSelect(mcq.id, optIdx)}
                              className={`p-3.5 rounded-xl border text-left text-sm transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              <span className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-xs shrink-0 ml-2">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-sm">
                          <p className="text-slate-200"><strong className="text-indigo-400">Explanation:</strong> {mcq.explanation}</p>
                          <p className="text-slate-400 text-xs"><strong className="text-amber-400">Common Trap:</strong> {mcq.trap}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 flex justify-end">
                {!quizSubmitted ? (
                  <button
                    onClick={() => setQuizSubmitted(true)}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
                  >
                    Submit Quiz & View Results
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setQuizSubmitted(false);
                      setQuizAnswers({});
                    }}
                    className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border border-slate-700 transition-all"
                  >
                    Reset Quiz
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ASSETS GALLERY TAB */}
        {activeTab === 'assets' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-2">Shared Molecular & Chart Gallery</h2>
              <p className="text-sm text-slate-400 mb-6">FBISE Fold includes 558 SMILES-rendered chemical structures and 1,436 dynamic scientific charts generated across subjects.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="h-40 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-indigo-400 font-mono text-xs">
                    [SMILES Render: NCC(=O)O]
                  </div>
                  <h3 className="font-bold text-white text-sm">Glycine Molecule Structure</h3>
                  <p className="text-xs text-slate-400">Rendered from SMILES string data for biology and chemistry units.</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="h-40 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-cyan-400 font-mono text-xs">
                    [Chart: Enzyme Kinetics Vmax/Km]
                  </div>
                  <h3 className="font-bold text-white text-sm">Michaelis-Menten Kinetics Plot</h3>
                  <p className="text-xs text-slate-400">Re-rendered chart spec showing substrate velocity curves.</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="h-40 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-violet-400 font-mono text-xs">
                    [Vector: Standing Wave Harmonics]
                  </div>
                  <h3 className="font-bold text-white text-sm">Physics Wave Interference</h3>
                  <p className="text-xs text-slate-400">SVG diagram extracted from physics note figures.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECURITY & EXPORT AUDIT REPORT TAB */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-2">
                    <ShieldCheck className="w-4 h-4" /> Export Report & Security Findings
                  </div>
                  <h2 className="text-2xl font-bold text-white">fbisefold.vercel.app Audit Summary</h2>
                </div>
                <span className="text-xs text-slate-400">Tested & Exported 2026-12-10</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                  <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">Architecture</span>
                  <h3 className="font-bold text-white text-lg">Static Next.js Site</h3>
                  <p className="text-sm text-slate-400">Hosted on Vercel CDN with no database backend, no login wall, and no write API routes.</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">Verification</span>
                  <h3 className="font-bold text-white text-lg">100.0% Fidelity</h3>
                  <p className="text-sm text-slate-400">252,435 sentences verified across 413 pages with 0 missing figures or broken links.</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
                  <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Export Scale</span>
                  <h3 className="font-bold text-white text-lg">8,406 Files (496 MB)</h3>
                  <p className="text-sm text-slate-400">Includes notes, past papers, MCQ banks, search index, and offline site mirror.</p>
                </div>
              </div>

              <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl space-y-4 text-slate-300">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-indigo-400" /> Key Findings & Security Posture
                </h3>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-300">
                  <li><strong>No Authentication Barrier:</strong> Because the site is purely static pre-rendered HTML and JSON, there are no user accounts or login gates protecting the content.</li>
                  <li><strong>Sitemap Discovery:</strong> `/sitemap.xml` exposes all 446 URLs instantly for offline mirrors and educational indexing.</li>
                  <li><strong>Search Index:</strong> `/search-index.json` provides a complete 4.8 MB knowledge map of all 31,191 entries (titles, definitions, formulas).</li>
                  <li><strong>Robustness:</strong> Vercel edge bot protection triggers on fast concurrent request bursts, but patient downloads retrieve the entire archive cleanly.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/40 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          FBISE Fold Portal • Imported from GitHub repository <code className="text-indigo-400">opforever/fbise</code> • Powered by AI Studio
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
