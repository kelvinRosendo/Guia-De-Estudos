// DATAS
export const FUVEST_DATE = new Date('2026-11-08T08:00:00');
export const ENEM_DATE = new Date('2026-11-01T08:00:00');
export const INICIO = new Date('2026-04-13T00:00:00'); // inicio semana 2

// LEITURAS
export const LEITURAS = [
  { titulo: 'Opúsculo Humanitário', ano: '1853', autor: 'Nísia Floresta' },
  { titulo: 'Nebulosas', ano: '1872', autor: 'Narcisa Amália' },
  { titulo: 'Memórias de Martha', ano: '1899', autor: 'Julia Lopes de Almeida' },
  { titulo: 'Caminho de pedras', ano: '1937', autor: 'Rachel de Queiroz' },
  { titulo: 'A paixão segundo G. H.', ano: '1964', autor: 'Clarice Lispector' },
  { titulo: 'Geografia', ano: '1967', autor: 'Sophia de Mello Breyner Andresen' },
  { titulo: 'Balada de amor ao vento', ano: '1990', autor: 'Paulina Chiziane' },
  { titulo: 'Canção para ninar menino grande', ano: '2018', autor: 'Conceição Evaristo' },
  { titulo: 'A visão das plantas', ano: '2019', autor: 'Djaimilia Pereira de Almeida' },
];

// MODELO DE CONTEUDO CENTRAL
export const SOURCE_PRIORITY = ['pedro-assad', 'alternativo'];
export const VIDEO_COMPLETION_RULES = {
  percentToComplete: 90,
  minimumMinutesToComplete: 40,
};

export const DISCIPLINAS = [
  { id: 'quimica', label: 'Química', icon: '🧪', cls: 'q', emphasis: 'maxima', examFocus: ['fuvest', 'enem'] },
  { id: 'portugues', label: 'Português', icon: '📖', cls: 'p', emphasis: 'alta', examFocus: ['fuvest', 'enem'] },
  { id: 'matematica', label: 'Matemática', icon: '📐', cls: 'm', emphasis: 'estrategica', examFocus: ['fuvest', 'enem'] },
  { id: 'geografia', label: 'Geografia', icon: '🌎', cls: 'g', emphasis: 'suporte', examFocus: ['fuvest', 'enem'] },
  { id: 'historia', label: 'História', icon: '🏛️', cls: 'h', emphasis: 'suporte', examFocus: ['fuvest', 'enem'] },
  { id: 'fuvest', label: 'FUVEST', icon: '🎯', cls: 'r', emphasis: 'prova', examFocus: ['fuvest'] },
];

const DISCIPLINA_ALIAS = {
  Química: 'quimica',
  Português: 'portugues',
  Matemática: 'matematica',
  Geografia: 'geografia',
  História: 'historia',
  'Geografia + História': 'geografia',
  FUVEST: 'fuvest',
  Simulado: 'fuvest',
  'Simulado completo': 'fuvest',
  'Simulado final': 'fuvest',
  'Descanso + revisão leve': 'fuvest',
};

export const ROADMAPS = {
  quimica: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Estequiometria', 'Ligações químicas', 'Soluções'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['Termoquímica', 'Equilíbrio químico'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['Química orgânica', 'Funções orgânicas', 'Reações orgânicas'] },
    ],
    principalIndex: [
      'quimica-estequiometria-parte-2',
      'quimica-ligacoes-quimicas',
      'quimica-solucoes',
      'quimica-termoquimica',
      'quimica-equilibrio-quimico',
      'quimica-organica-introducao',
    ],
    subIndexes: [
      { id: 'quimica-fundamentos', label: 'Fundamentos', topics: ['Estequiometria', 'Ligações químicas', 'Soluções'] },
      { id: 'quimica-fisico-quimica', label: 'Físico-química', topics: ['Termoquímica', 'Equilíbrio químico'] },
      { id: 'quimica-organica', label: 'Orgânica', topics: ['Química orgânica', 'Funções orgânicas', 'Reações orgânicas'] },
    ],
  },
  portugues: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Classes gramaticais', 'Pronomes'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['Concordância verbal', 'Concordância nominal', 'Regência'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['Sintaxe', 'Interpretação', 'Revisão geral'] },
    ],
    principalIndex: [
      'portugues-classes-gramaticais-substantivo-verbo',
      'portugues-concordancia-verbal',
      'portugues-regencia',
      'portugues-sintaxe',
    ],
    subIndexes: [
      { id: 'portugues-gramatica', label: 'Gramática', topics: ['Classes gramaticais', 'Concordância', 'Regência'] },
      { id: 'portugues-sintaxe', label: 'Sintaxe', topics: ['Sintaxe', 'Revisão geral'] },
      { id: 'portugues-interpretacao', label: 'Interpretação', topics: ['Interpretação + gramática completa'] },
    ],
  },
  matematica: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Função quadrática', 'Trigonometria (introdução)'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['Trigonometria', 'Geometria plana'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['Geometria espacial', 'Revisão completa'] },
    ],
    principalIndex: [
      'matematica-funcao-quadratica',
      'matematica-trigonometria-introducao',
      'matematica-geometria-plana',
      'matematica-geometria-espacial',
    ],
    subIndexes: [
      { id: 'matematica-funcoes', label: 'Funções', topics: ['Função quadrática'] },
      { id: 'matematica-trigonometria', label: 'Trigonometria', topics: ['Trigonometria (introdução)', 'Trigonometria'] },
      { id: 'matematica-geometria', label: 'Geometria', topics: ['Geometria plana', 'Geometria espacial'] },
    ],
  },
  geografia: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Geografia física'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['População', 'Geopolítica'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['Brasil', 'Revisão geral'] },
    ],
    principalIndex: ['geografia-geografia-fisica', 'geografia-geopolitica', 'geografia-brasil'],
    subIndexes: [
      { id: 'geografia-fisica', label: 'Geografia física', topics: ['Geografia física'] },
      { id: 'geografia-humana', label: 'Geografia humana', topics: ['População', 'Geopolítica'] },
      { id: 'geografia-brasil', label: 'Brasil', topics: ['Brasil'] },
    ],
  },
  historia: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Brasil Império'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['República'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['História geral', 'Revisão geral'] },
    ],
    principalIndex: ['historia-brasil-imperio', 'historia-republica', 'historia-historia-geral'],
    subIndexes: [
      { id: 'historia-brasil', label: 'História do Brasil', topics: ['Brasil Império', 'República'] },
      { id: 'historia-geral', label: 'História geral', topics: ['História geral'] },
    ],
  },
  fuvest: {
    levels: [
      { id: 'base', label: 'Nível 1: Base', topics: ['Provas antigas'] },
      { id: 'intermediario', label: 'Nível 2: Intermediário', topics: ['Correção', 'Revisão de pontos fracos'] },
      { id: 'avancado', label: 'Nível 3: Avançado', topics: ['Prova completa', 'Simulado final'] },
    ],
    principalIndex: [
      'fuvest-provas-antigas',
      'fuvest-prova-completa',
      'fuvest-correcao',
      'fuvest-revisao-de-pontos-fracos',
    ],
    subIndexes: [
      { id: 'fuvest-provas', label: 'Provas antigas', topics: ['Provas antigas', 'Prova completa'] },
      { id: 'fuvest-revisao', label: 'Revisão', topics: ['Correção', 'Revisão de pontos fracos', 'Revisão leve'] },
    ],
  },
};

export const VIDEO_SEED_INPUT = [
  { id: 'pedro-assad-01', url: 'https://youtu.be/_EmywnyCOM0', source: 'pedro-assad', title: 'Toda a Matemática do ENEM em 12 horas', disciplineId: 'matematica', kind: 'aulao', level: 'avancado' },
  { id: 'pedro-assad-02', url: 'https://youtu.be/M58XvuZ4Zy8', source: 'pedro-assad', title: 'Toda a Física do ENEM em 12 horas', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-03', url: 'https://youtu.be/JQfJMJrV5Bk', source: 'pedro-assad', title: 'Matemática do ensino fundamental para o ENEM', disciplineId: 'matematica', kind: 'aulao', level: 'base' },
  { id: 'pedro-assad-04', url: 'https://youtu.be/M3Bbg1bginM', source: 'pedro-assad', title: 'Curso completo de cinemática para o ENEM', disciplineId: null, kind: 'topico', level: null },
  { id: 'pedro-assad-05', url: 'https://www.youtube.com/live/rfvBCtd2VNE', source: 'pedro-assad', title: 'Aulão Pedro Assad 05', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-06', url: 'https://youtu.be/I6XycvmojEo', source: 'pedro-assad', title: 'Tudo de citologia para o ENEM', disciplineId: null, kind: 'topico', level: null },
  { id: 'pedro-assad-07', url: 'https://youtu.be/VFly2_ikd8Q', source: 'pedro-assad', title: 'Tudo de genética para o ENEM', disciplineId: null, kind: 'topico', level: null },
  { id: 'pedro-assad-08', url: 'https://youtu.be/6ZceJt72hQs', source: 'pedro-assad', title: 'Aulão Pedro Assad 08', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-09', url: 'https://youtu.be/tkn-YU7rleQ', source: 'pedro-assad', title: 'Tudo de geografia física para o ENEM', disciplineId: 'geografia', kind: 'topico', level: 'base' },
  { id: 'pedro-assad-10', url: 'https://youtu.be/ekZi8MYe06g', source: 'pedro-assad', title: 'Figuras de linguagem para o ENEM', disciplineId: 'portugues', kind: 'topico', level: 'intermediario' },
  { id: 'pedro-assad-11', url: 'https://youtu.be/QQiVQJtFMnI', source: 'pedro-assad', title: 'Tudo de função do primeiro grau para o ENEM', disciplineId: 'matematica', kind: 'topico', level: 'base' },
  { id: 'pedro-assad-12', url: 'https://youtu.be/HNldzs3-aZM', source: 'pedro-assad', title: 'Aulão Pedro Assad 12', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-13', url: 'https://youtu.be/YJDB9JlZhPA', source: 'pedro-assad', title: 'Aulão Pedro Assad 13', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-14', url: 'https://youtu.be/S5O-_kHn3W0', source: 'pedro-assad', title: 'Aulão Pedro Assad 14', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-15', url: 'https://www.youtube.com/live/7HEKqvV2JiU', source: 'pedro-assad', title: 'Aulão Pedro Assad 15', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-16', url: 'https://youtu.be/K3g7l1hIREw', source: 'pedro-assad', title: 'Aulão Pedro Assad 16', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-17', url: 'https://www.youtube.com/live/vzvROE_O6X8', source: 'pedro-assad', title: 'Aulão Pedro Assad 17', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-18', url: 'https://youtu.be/1duUBUleN2I', source: 'pedro-assad', title: 'Aulão Pedro Assad 18', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-19', url: 'https://youtu.be/fN-tmG-kzzw', source: 'pedro-assad', title: 'Aulão Pedro Assad 19', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-20', url: 'https://youtu.be/eiNb-LfEDHI', source: 'pedro-assad', title: 'Aulão Pedro Assad 20', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-21', url: 'https://youtu.be/m4X6guWd5So', source: 'pedro-assad', title: 'Aulão Pedro Assad 21', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-22', url: 'https://youtu.be/x1tx_KZZW1M', source: 'pedro-assad', title: 'Aulão Pedro Assad 22', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-23', url: 'https://www.youtube.com/live/HzfUb90-Q7Y', source: 'pedro-assad', title: 'Aulão Pedro Assad 23', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-24', url: 'https://www.youtube.com/live/FTqZ-Ew8ZNM', source: 'pedro-assad', title: 'Aulão Pedro Assad 24', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-25', url: 'https://youtu.be/7DXuzcD5erI', source: 'pedro-assad', title: 'Aulão Pedro Assad 25', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-26', url: 'https://youtu.be/aaGx54PbdvA', source: 'pedro-assad', title: 'Aulão Pedro Assad 26', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-27', url: 'https://youtu.be/8ZTMDDJ0pXE', source: 'pedro-assad', title: 'Aulão Pedro Assad 27', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-28', url: 'https://youtu.be/vBhhE-Y6YYs', source: 'pedro-assad', title: 'Aulão Pedro Assad 28', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-29', url: 'https://youtu.be/0QoqAjdfsPM', source: 'pedro-assad', title: 'Aulão Pedro Assad 29', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-30', url: 'https://youtu.be/cBYDah2TJNs', source: 'pedro-assad', title: 'Aulão Pedro Assad 30', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-31', url: 'https://youtu.be/0-A20W9YWIM', source: 'pedro-assad', title: 'Aulão Pedro Assad 31', disciplineId: null, kind: 'aulao', level: null },
  { id: 'pedro-assad-32', url: 'https://youtu.be/b90GgXchJ28', source: 'pedro-assad', title: 'Aulão Pedro Assad 32', disciplineId: null, kind: 'aulao', level: null },
];

// CRONOGRAMA LEGADO
// Estrutura: semanas indexadas a partir de 2 (semana 2 = inicio)
// Cada semana tem dias: seg, ter, qua, qui, sex, sab, dom
const LEGACY_SEMANAS = [
  { num: 2, label: 'Semana 2 · 13/04', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Estequiometria (parte 2)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A1', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Classes gramaticais (substantivo + verbo)', tempo: '30 min', questoes: 10, aulas: [{ num: 'A1', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Função quadrática', tempo: '40 min', questoes: 15, aulas: [{ num: 'A1', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Ligações químicas', tempo: '30 min', questoes: 10, aulas: [{ num: 'A2', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sg', icon: '🌎', materia: 'Geografia', tipo: 'Videoaula + Exercícios', tema: 'Geografia física', tempo: '30 min', questoes: 10, aulas: [{ num: 'A1', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão + Lista', tema: 'Estequiometria · revisão geral', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Química · Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Classes gramaticais', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Português · Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Função quadrática', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Matemática · Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado completo', tipo: 'Simulado + correção', tema: 'Todas as matérias da semana', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Provas FUVEST · Acervo oficial', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 3, label: 'Semana 3 · 20/04', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Ligações químicas (continuação)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A3', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Classes gramaticais (pronomes)', tempo: '30 min', questoes: 10, aulas: [{ num: 'A2', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Função quadrática (problemas)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A2', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Soluções', tempo: '30 min', questoes: 10, aulas: [{ num: 'A4', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sh', icon: '🏛️', materia: 'História', tipo: 'Videoaula + Exercícios', tema: 'Brasil Império', tempo: '30 min', questoes: 10, aulas: [{ num: 'A1', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão + Lista', tema: 'Ligações + Soluções', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Pronomes e classes gramaticais', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Função quadrática', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 4, label: 'Semana 4 · 27/04', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Soluções (continuação)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A5', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Concordância verbal', tempo: '30 min', questoes: 10, aulas: [{ num: 'A3', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Trigonometria (introdução)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A3', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Termoquímica', tempo: '30 min', questoes: 10, aulas: [{ num: 'A6', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sg', icon: '🌎', materia: 'Geografia', tipo: 'Videoaula + Exercícios', tema: 'População', tempo: '30 min', questoes: 10, aulas: [{ num: 'A2', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Lista pesada', tema: 'Soluções + Termoquímica', tempo: '50 min', questoes: 25, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Concordância verbal', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Trigonometria', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 5, label: 'Semana 5 · 04/05', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Termoquímica (continuação)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A7', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Concordância nominal', tempo: '30 min', questoes: 10, aulas: [{ num: 'A4', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Trigonometria', tempo: '40 min', questoes: 15, aulas: [{ num: 'A4', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sh', icon: '🏛️', materia: 'História', tipo: 'Videoaula + Exercícios', tema: 'República', tempo: '30 min', questoes: 10, aulas: [{ num: 'A2', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios + revisão', tema: 'Termoquímica', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Termoquímica', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Concordância', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Trigonometria', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 6, label: 'Semana 6 · 11/05', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Equilíbrio químico', tempo: '40 min', questoes: 15, aulas: [{ num: 'A8', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Regência', tempo: '30 min', questoes: 10, aulas: [{ num: 'A5', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Trigonometria (problemas)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A5', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sg', icon: '🌎', materia: 'Geografia', tipo: 'Videoaula + Exercícios', tema: 'Geopolítica', tempo: '30 min', questoes: 10, aulas: [{ num: 'A3', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios', tema: 'Equilíbrio químico', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Equilíbrio', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Regência', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Trigonometria', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 7, label: 'Semana 7 · 18/05', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Equilíbrio (continuação)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A9', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Regência (continuação)', tempo: '30 min', questoes: 10, aulas: [{ num: 'A6', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Geometria plana', tempo: '40 min', questoes: 15, aulas: [{ num: 'A6', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sh', icon: '🏛️', materia: 'História', tipo: 'Videoaula + Exercícios', tema: 'História geral', tempo: '30 min', questoes: 10, aulas: [{ num: 'A3', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios', tema: 'Equilíbrio', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Equilíbrio', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Regência', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Geometria plana', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 8, label: 'Semana 8 · 25/05', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Química orgânica (introdução)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A10', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Sintaxe', tempo: '30 min', questoes: 10, aulas: [{ num: 'A7', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Geometria plana (problemas)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A7', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sg', icon: '🌎', materia: 'Geografia', tipo: 'Videoaula + Exercícios', tema: 'Brasil', tempo: '30 min', questoes: 10, aulas: [{ num: 'A4', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios', tema: 'Orgânica', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Orgânica (intro)', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Sintaxe', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Geometria plana', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 9, label: 'Semana 9 · 01/06', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Orgânica (funções orgânicas)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A11', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Videoaula + Exercícios', tema: 'Sintaxe (continuação)', tempo: '30 min', questoes: 10, aulas: [{ num: 'A8', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Geometria espacial', tempo: '40 min', questoes: 15, aulas: [{ num: 'A8', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios', tema: 'Funções orgânicas', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Exercícios', tema: 'Geometria espacial', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Funções orgânicas', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Sintaxe', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Geometria espacial', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 10, label: 'Semana 10 · 08/06', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Videoaula + Exercícios', tema: 'Orgânica (reações)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A12', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão geral', tema: 'Revisão completa de gramática', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Videoaula + Exercícios', tema: 'Geometria espacial (problemas)', tempo: '40 min', questoes: 15, aulas: [{ num: 'A9', label: 'Adicionar link da aula', url: null }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Exercícios', tema: 'Reações orgânicas', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Química', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Exercícios', tema: 'Geometria espacial', tempo: '30 min', questoes: 10, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] }] },
    { id: 'sab', label: 'Sábado', slots: [
      { cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão', tema: 'Orgânica (reações)', tempo: '40 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
      { cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão', tema: 'Revisão geral', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] },
      { cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão', tema: 'Geometria espacial', tempo: '25 min', questoes: 0, aulas: [{ num: 'Q', label: 'Questões', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' }] },
    ] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado', tipo: 'Simulado + correção', tema: 'Todas as matérias', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 11, label: 'Semana 11 · REVISÃO', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sq', icon: '🧪', materia: 'Química', tipo: 'Revisão geral', tema: 'Todos os temas de Química', tempo: '60 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Química · Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/quimica' }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sp', icon: '📖', materia: 'Português', tipo: 'Revisão geral', tema: 'Interpretação + gramática completa', tempo: '45 min', questoes: 15, aulas: [{ num: 'Q', label: 'Questões de Português', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sm', icon: '📐', materia: 'Matemática', tipo: 'Revisão geral', tema: 'Revisão completa', tempo: '60 min', questoes: 20, aulas: [{ num: 'Q', label: 'Questões de Matemática', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/matematica' }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sg', icon: '🌎', materia: 'Geografia + História', tipo: 'Revisão geral', tema: 'Todos os temas', tempo: '45 min', questoes: 15, aulas: [{ num: 'Q', label: 'Questões de Geografia', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/geografia' }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Provas antigas', tema: 'Resolver prova completa', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'sab', label: 'Sábado', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Provas antigas', tema: 'Resolver + corrigir prova completa', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Simulado final', tipo: 'Simulado + correção profunda', tema: 'Todas as matérias', tempo: '4h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
  { num: 12, label: 'Semana 12 · FUVEST', dias: [
    { id: 'seg', label: 'Segunda', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Prova completa', tema: 'Resolver prova antiga completa', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'ter', label: 'Terça', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Correção', tema: 'Corrigir erros da prova de ontem', tempo: '2h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'qua', label: 'Quarta', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Prova completa', tema: 'Resolver nova prova completa', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'qui', label: 'Quinta', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Revisão de pontos fracos', tema: 'Focar nos erros recorrentes', tempo: '2h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'sex', label: 'Sexta', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Prova completa', tema: 'Mais uma prova antiga', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'sab', label: 'Sábado', slots: [{ cls: 'sr', icon: '🎯', materia: 'FUVEST', tipo: 'Revisão final da semana', tema: 'Consolidar o que errou', tempo: '3h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
    { id: 'dom', label: 'Domingo', slots: [{ cls: 'sr', icon: '🎯', materia: 'Descanso + revisão leve', tipo: 'Revisão leve', tema: 'Ler anotações, sem prova nova', tempo: '1h', questoes: 0, aulas: [{ num: 'P', label: 'Acervo FUVEST', url: 'https://acervo.fuvest.br/' }] }] },
  ] },
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function inferDisciplineId(materia) {
  return DISCIPLINA_ALIAS[materia] || 'fuvest';
}

function inferRoadmapLevel(disciplineId, tema, tipo) {
  if (disciplineId === 'fuvest') return 'avancado';

  const roadmap = ROADMAPS[disciplineId];
  if (!roadmap) return 'base';

  const text = `${tema} ${tipo}`.toLowerCase();
  if (text.includes('revis') || text.includes('simulado') || text.includes('prova')) return 'avancado';

  const matchingLevel = roadmap.levels.find(level =>
    level.topics.some(topic => text.includes(topic.toLowerCase()))
  );

  return matchingLevel ? matchingLevel.id : 'base';
}

function inferPrimaryIndex(disciplineId) {
  const roadmap = ROADMAPS[disciplineId];
  return roadmap ? roadmap.principalIndex : [];
}

function enrichSlot(slot, semanaNum, diaId, slotIndex) {
  const disciplineId = inferDisciplineId(slot.materia);
  const contentId = `${disciplineId}-${slugify(slot.tema || slot.tipo || `slot-${slotIndex + 1}`)}`;
  const primaryIndex = inferPrimaryIndex(disciplineId);
  const hasVideoLink = slot.aulas.some(aula => !!aula.url);

  return {
    ...slot,
    id: `${semanaNum}-${diaId}-${slotIndex + 1}`,
    disciplineId,
    contentId,
    roadmapLevel: inferRoadmapLevel(disciplineId, slot.tema || '', slot.tipo || ''),
    studyMode: primaryIndex.includes(contentId) ? 'principal' : 'support',
    progressState: 'not_started',
    sourcePriority: SOURCE_PRIORITY,
    completionRules: VIDEO_COMPLETION_RULES,
    videoSeedIds: [],
    hasMappedVideo: hasVideoLink,
  };
}

export const SEMANAS = LEGACY_SEMANAS.map(semana => ({
  ...semana,
  dias: semana.dias.map(dia => ({
    ...dia,
    slots: dia.slots.map((slot, index) => enrichSlot(slot, semana.num, dia.id, index)),
  })),
}));
