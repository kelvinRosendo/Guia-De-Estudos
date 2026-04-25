import { useEffect, useMemo, useState } from 'react';
import { ENEM_DATE, FUVEST_DATE, LEITURAS, SEMANAS } from '../data/schedule.js';

type Aula = {
  num: string;
  label: string;
  url: string | null;
};

type Slot = {
  id: string;
  cls: string;
  icon: string;
  materia: string;
  tipo: string;
  tema: string;
  tempo: string;
  questoes: number;
  aulas: Aula[];
};

type Dia = {
  id: string;
  label: string;
  slots: Slot[];
};

type Semana = {
  num: number;
  label: string;
  dias: Dia[];
};

type Leitura = {
  titulo: string;
  ano: string;
  autor: string;
};

type CountdownState = {
  days: string;
  hours: string;
  mins: string;
  secs: string;
};

type SubjectLinkSection = {
  label: string;
  links: { label: string; url: string }[];
};

const typedSemanas = SEMANAS as Semana[];
const typedLeituras = LEITURAS as Leitura[];

const subjectCards: Array<{
  id: string;
  cls: string;
  icon: string;
  name: string;
  badge: string;
  count: string;
  sections: SubjectLinkSection[];
}> = [
  {
    id: 'quimica',
    cls: 'q',
    icon: '🧪',
    name: 'Química',
    badge: 'Prioridade máxima',
    count: '5 links',
    sections: [
      {
        label: 'Videoaulas',
        links: [
          { label: 'Química do Monstro', url: 'https://www.youtube.com/@quimicadomonstro/videos' },
          { label: 'Professor Michel', url: 'https://www.youtube.com/@ProfessorMichel/videos' },
          { label: 'Me Salva', url: 'https://www.youtube.com/@MeSalva/videos' },
        ],
      },
      {
        label: 'Questões',
        links: [
          { label: 'Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' },
          { label: 'Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/quimica' },
        ],
      },
    ],
  },
  {
    id: 'portugues',
    cls: 'p',
    icon: '📖',
    name: 'Português',
    badge: 'Prioridade alta',
    count: '5 links',
    sections: [
      {
        label: 'Videoaulas',
        links: [
          { label: 'Noslen', url: 'https://www.youtube.com/@noslen/videos' },
          { label: 'Português c/ Letícia', url: 'https://www.youtube.com/@portuguescomleticia/videos' },
          { label: 'Me Salva', url: 'https://www.youtube.com/@MeSalva/videos' },
        ],
      },
      {
        label: 'Questões',
        links: [
          { label: 'Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' },
          { label: 'Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/letras-portugues' },
        ],
      },
    ],
  },
  {
    id: 'matematica',
    cls: 'm',
    icon: '📐',
    name: 'Matemática',
    badge: 'Manutenção + prova',
    count: '5 links',
    sections: [
      {
        label: 'Videoaulas',
        links: [
          { label: 'Professor Ferretto', url: 'https://www.youtube.com/@professorferretto/videos' },
          { label: 'Matemática em Exercícios', url: 'https://www.youtube.com/@matematicaemexercicios/videos' },
          { label: 'Me Salva', url: 'https://www.youtube.com/@MeSalva/videos' },
        ],
      },
      {
        label: 'Questões',
        links: [
          { label: 'Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' },
          { label: 'Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/matematica' },
        ],
      },
    ],
  },
  {
    id: 'geografia',
    cls: 'g',
    icon: '🌎',
    name: 'Geografia',
    badge: 'Suporte',
    count: '4 links',
    sections: [
      {
        label: 'Videoaulas',
        links: [
          { label: 'Geo Brasil', url: 'https://www.youtube.com/@geobrasil/videos' },
          { label: 'Parabólica', url: 'https://www.youtube.com/@parabolica/videos' },
        ],
      },
      {
        label: 'Questões',
        links: [
          { label: 'Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' },
          { label: 'Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/geografia' },
        ],
      },
    ],
  },
  {
    id: 'historia',
    cls: 'h',
    icon: '🏛️',
    name: 'História',
    badge: 'Suporte',
    count: '4 links',
    sections: [
      {
        label: 'Videoaulas',
        links: [
          { label: 'Parabólica', url: 'https://www.youtube.com/@parabolica/videos' },
          { label: 'Se Liga Nessa História', url: 'https://www.youtube.com/@SeLigaNessaHistoria/videos' },
        ],
      },
      {
        label: 'Questões',
        links: [
          { label: 'Estuda.com', url: 'https://app.estuda.com/questoes_categorias/?onboarding=questoes' },
          { label: 'Qconcursos', url: 'https://www.qconcursos.com/questoes-de-vestibular/disciplinas/historia' },
        ],
      },
    ],
  },
];

function pad(value: number) {
  return String(value).padStart(2, '0');
}

function getDiaSemana() {
  return ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'][new Date().getDay()];
}

function getSemanaAtual() {
  const hoje = new Date();
  const diffMs = hoje.getTime() - new Date('2026-04-13T00:00:00').getTime();
  const diffSemanas = Math.floor(diffMs / (7 * 86400000));
  const idx = Math.min(Math.max(diffSemanas, 0), typedSemanas.length - 1);
  return typedSemanas[idx].num;
}

function getCountdown(targetDate: Date): CountdownState {
  const diff = targetDate.getTime() - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', mins: '00', secs: '00' };
  }

  const days = Math.floor(diff / 864e5);
  const hours = Math.floor((diff % 864e5) / 36e5);
  const mins = Math.floor((diff % 36e5) / 6e4);
  const secs = Math.floor((diff % 6e4) / 1e3);

  return {
    days: String(days),
    hours: pad(hours),
    mins: pad(mins),
    secs: pad(secs),
  };
}

const CL_KEY = 'fuvest-cl-v2';
const CL_DATE = 'fuvest-cl-date';

function loadChecklistState() {
  const saved = localStorage.getItem(CL_DATE);
  const today = new Date().toDateString();

  if (saved !== today) {
    localStorage.setItem(CL_DATE, today);
    localStorage.removeItem(CL_KEY);
    return {} as Record<string, boolean>;
  }

  try {
    return JSON.parse(localStorage.getItem(CL_KEY) || '{}') as Record<string, boolean>;
  } catch {
    return {};
  }
}

function saveChecklistState(state: Record<string, boolean>) {
  localStorage.setItem(CL_KEY, JSON.stringify(state));
}

function App() {
  const [openMateria, setOpenMateria] = useState<string | null>(null);
  const [selectedSemana, setSelectedSemana] = useState<number>(getSemanaAtual());
  const [selectedDia, setSelectedDia] = useState<string>('');
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() => loadChecklistState());
  const [fuvestCountdown, setFuvestCountdown] = useState<CountdownState>(() => getCountdown(FUVEST_DATE as Date));
  const [enemCountdown, setEnemCountdown] = useState<CountdownState>(() => getCountdown(ENEM_DATE as Date));

  const semanaAtualNumero = useMemo(() => getSemanaAtual(), []);
  const semanaAtiva = useMemo(
    () => typedSemanas.find(semana => semana.num === selectedSemana) ?? typedSemanas[0],
    [selectedSemana]
  );

  useEffect(() => {
    const currentDay = getDiaSemana();
    const dayExists = semanaAtiva.dias.some(dia => dia.id === currentDay);
    const nextDay = semanaAtiva.num === semanaAtualNumero && dayExists ? currentDay : semanaAtiva.dias[0].id;
    setSelectedDia(nextDay);
  }, [semanaAtiva, semanaAtualNumero]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFuvestCountdown(getCountdown(FUVEST_DATE as Date));
      setEnemCountdown(getCountdown(ENEM_DATE as Date));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const diaAtivo = semanaAtiva.dias.find(dia => dia.id === selectedDia) ?? semanaAtiva.dias[0];

  const checklistTasks = useMemo(() => {
    const tasks: Array<{ id: string; label: string; sub: string; tempo: string; dot: string }> = [];
    diaAtivo.slots.forEach((slot, slotIndex) => {
      const dot = slot.cls === 'sq' ? 'q' : slot.cls === 'sp' ? 'p' : slot.cls === 'sm' ? 'm' : slot.cls === 'sg' ? 'g' : slot.cls === 'sh' ? 'h' : 'r';
      tasks.push({
        id: `${semanaAtiva.num}-${diaAtivo.id}-${slotIndex}-aula`,
        label: `${slot.materia} · ${slot.tipo}`,
        sub: slot.tema,
        tempo: slot.tempo,
        dot,
      });
      if (slot.questoes > 0) {
        tasks.push({
          id: `${semanaAtiva.num}-${diaAtivo.id}-${slotIndex}-q`,
          label: `${slot.materia} · Resolver ${slot.questoes} questões`,
          sub: '',
          tempo: '~20 min',
          dot,
        });
      }
    });
    return tasks;
  }, [diaAtivo, semanaAtiva.num]);

  const checklistDone = checklistTasks.filter(task => checklistState[task.id]).length;
  const checklistProgress = checklistTasks.length > 0 ? Math.round((checklistDone / checklistTasks.length) * 100) : 0;

  function toggleChecklist(taskId: string) {
    const nextState = { ...loadChecklistState(), [taskId]: !checklistState[taskId] };
    saveChecklistState(nextState);
    setChecklistState(nextState);
  }

  function resetChecklist() {
    localStorage.removeItem(CL_KEY);
    setChecklistState({});
  }

  return (
    <div className="container">
      <header className="hero">
        <p className="hero-eyebrow">Guia de estudos · FUVEST 2026</p>
        <h1 className="hero-title">
          💥 O que vai fazer
          <br />
          <em>você passar</em>
        </h1>
        <p className="hero-desc">
          Abre, vê o que tem pra fazer hoje, executa. Sem enrolação. Química, Português, Matemática —
          tudo no plano, tudo com link, tudo com tempo definido.
        </p>
      </header>

      <div className="countdown-row">
        <CountdownCard label="FUVEST 2026" dateLabel="8 de novembro de 2026" className="fuvest-cd" state={fuvestCountdown} />
        <CountdownCard label="ENEM 2026" dateLabel="1 de novembro de 2026" className="enem-cd" state={enemCountdown} />
      </div>

      <section className="como-usar">
        <p className="como-usar-title">— o método. simples assim.</p>
        <div className="steps">
          <Step number="1" text="Assiste a aula" detail="20 min, focado, sem celular do lado" />
          <Step number="2" text="Faz questões" detail="20 min logo depois, sem consultar" />
          <Step number="3" text="Errou?" detail="Volta na aula, anota o padrão do erro" />
          <Step number="4" text="Sábado:" detail="revisão + lista pesada. Domingo: simulado completo" />
        </div>
        <div className="dica-box">
          <p className="dica-label">⚠ dica que muda o jogo</p>
          <p className="dica-text">
            FUVEST não é sobre <strong>saber tudo</strong> — é sobre <strong>reconhecer padrão de questão</strong>.
            <br />
            <br />
            Resolva provas antigas. Você vai ver os mesmos temas se repetindo. Quando isso acontecer, você está no nível certo.
          </p>
          <a className="dica-link" href="https://acervo.fuvest.br/" target="_blank" rel="noreferrer">
            → Acessar acervo FUVEST
          </a>
        </div>
      </section>

      <p className="materias-title">— clique na matéria para ver os links</p>
      <div className="materias-list">
        {subjectCards.map(card => {
          const isOpen = openMateria === card.id;
          return (
            <div key={card.id} className={`materia-card ${card.cls}${isOpen ? ' open' : ''}`}>
              <button className="materia-header" type="button" onClick={() => setOpenMateria(isOpen ? null : card.id)}>
                <div className="m-icon">{card.icon}</div>
                <div className="m-info">
                  <span className="m-name">{card.name}</span>
                  <span className="m-badge">{card.badge}</span>
                </div>
                <span className="m-count">{card.count}</span>
                <svg className="m-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="materia-body">
                <div className="section-row">
                  {card.sections.map(section => (
                    <div key={section.label} className="section-col">
                      <p className="col-label">{section.label}</p>
                      <ul className="link-list">
                        {section.links.map(link => (
                          <li key={link.url}>
                            <a href={link.url} target="_blank" rel="noreferrer">
                              <span className="arr">↗</span> {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section className="cronograma-section">
        <p className="cronograma-title">— cronograma · semana a semana</p>
        <div className="semana-nav">
          <span className="semana-label">Semana</span>
          <select className="semana-select" value={selectedSemana} onChange={event => setSelectedSemana(Number(event.target.value))}>
            {typedSemanas.map(semana => (
              <option key={semana.num} value={semana.num}>
                {semana.label}
              </option>
            ))}
          </select>
          {semanaAtiva.num === semanaAtualNumero ? <span className="semana-atual-badge">semana atual</span> : null}
        </div>
        <div className="cronograma-tabs">
          {semanaAtiva.dias.map(dia => (
            <button
              key={dia.id}
              type="button"
              className={`crono-tab${dia.id === diaAtivo.id ? ' active' : ''}`}
              onClick={() => setSelectedDia(dia.id)}
            >
              {dia.label}
            </button>
          ))}
        </div>
        <div id="cronoDays">
          <div className="crono-day active">
            {diaAtivo.slots.map(slot => (
              <div key={slot.id} className={`crono-slot ${slot.cls}`}>
                <div className="crono-slot-header">
                  <div className="crono-slot-icon">{slot.icon}</div>
                  <div className="crono-slot-info">
                    <span className="crono-slot-materia">{slot.materia}</span>
                    <span className="crono-slot-tipo">
                      {slot.tipo}
                      {slot.questoes > 0 ? ` · ${slot.questoes} questões` : ''}
                    </span>
                  </div>
                  <span className="crono-slot-tempo">{slot.tempo}</span>
                </div>
                <div className="crono-tema">
                  <span className="crono-tema-label">Tema</span>
                  {slot.tema}
                </div>
                <div className="crono-slot-body">
                  {slot.aulas.map(aula => (
                    <div key={`${slot.id}-${aula.num}`} className="crono-aula-item">
                      <span className="crono-aula-num">{aula.num}</span>
                      <a
                        href={aula.url || '#'}
                        className={`crono-aula-link${aula.url ? '' : ' placeholder'}`}
                        target={aula.url ? '_blank' : undefined}
                        rel={aula.url ? 'noreferrer' : undefined}
                      >
                        <span className="arr">↗</span> {aula.label}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="checklist-section">
        <p className="checklist-section-title">— checklist do dia · marque conforme executa</p>
        <div id="checklistContainer">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: '15px', fontWeight: 700, color: 'var(--ink)' }}>
              {diaAtivo.label} · {semanaAtiva.label.split('·')[0].trim()}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--ink-faint)' }}>
              {checklistDone}/{checklistTasks.length} concluídos
            </span>
          </div>
          <div className="checklist-progress-bar">
            <div className="checklist-progress-fill" style={{ width: `${checklistProgress}%` }} />
          </div>
          <div className="checklist-list">
            {checklistTasks.map(task => {
              const isDone = !!checklistState[task.id];
              return (
                <button key={task.id} type="button" className={`cl-item${isDone ? ' done' : ''}`} onClick={() => toggleChecklist(task.id)}>
                  <div className="cl-check">
                    <svg className="cl-check-svg" viewBox="0 0 10 8" fill="none">
                      <polyline points="1,4 3.5,6.5 9,1" stroke="#F5F0E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className={`cl-dot ${task.dot}`} />
                  <span className="cl-label">
                    {task.label}
                    {task.sub ? <><br /><span style={{ fontSize: '11px', color: 'var(--ink-faint)' }}>{task.sub}</span></> : null}
                  </span>
                  <span className="cl-tempo">{task.tempo}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <button className="reset-btn" type="button" onClick={resetChecklist}>
            ↺ resetar dia
          </button>
        </div>
      </section>

      <section className="leituras-section">
        <p className="leituras-title">— leituras obrigatórias · vestibular 2027</p>
        <div className="leituras-card">
          <div className="leituras-header">
            <span className="leituras-icon">📚</span>
            <h2 className="leituras-heading">Leituras Obrigatórias</h2>
            <span className="leituras-badge">9 livros</span>
          </div>
          <p className="leituras-desc">
            Além do conteúdo programático, há nove livros de leitura obrigatória no vestibular 2027.
            Conhecer bem as obras garante ponto na redação e interpretação.
          </p>
          <ul className="livro-list">
            {typedLeituras.map((livro, index) => (
              <li key={livro.titulo} className="livro-item">
                <span className="livro-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="livro-titulo">
                  {livro.titulo} <span className="livro-ano">({livro.ano})</span>
                </span>
                <span className="livro-autor">{livro.autor}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fuvest-banner">
        <div className="fuvest-header">
          <span className="fuvest-icon">🎯</span>
          <h2 className="fuvest-title">Acervo de Provas FUVEST</h2>
        </div>
        <p className="fuvest-desc">
          Essa é a arma principal. <strong>Resolva provas antigas de anos diferentes</strong> — você vai começar a ver os mesmos padrões se repetindo. Quando isso acontecer, você sabe que está no nível certo.
        </p>
        <a className="fuvest-cta" href="https://acervo.fuvest.br/" target="_blank" rel="noreferrer">
          Acessar acervo oficial →
        </a>
      </section>

      <footer className="footer">
        <span className="footer-text">Feito pra quem vai passar de verdade.</span>
        <span className="footer-tag">FUVEST · 2026</span>
      </footer>
    </div>
  );
}

function CountdownCard({
  label,
  dateLabel,
  className,
  state,
}: {
  label: string;
  dateLabel: string;
  className: string;
  state: CountdownState;
}) {
  return (
    <div className={`countdown-card ${className}`}>
      <div className="cd-label">
        <span className="cd-label-dot" /> {label}
      </div>
      <div className="cd-units">
        <CountdownUnit value={state.days} label="dias" />
        <span className="cd-sep">:</span>
        <CountdownUnit value={state.hours} label="horas" />
        <span className="cd-sep">:</span>
        <CountdownUnit value={state.mins} label="min" />
        <span className="cd-sep">:</span>
        <CountdownUnit value={state.secs} label="seg" />
      </div>
      <p className="cd-date">{dateLabel}</p>
    </div>
  );
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="cd-unit">
      <span className="cd-num">{value}</span>
      <span className="cd-unit-label">{label}</span>
    </div>
  );
}

function Step({ number, text, detail }: { number: string; text: string; detail: string }) {
  const [prefix, suffix] = text.endsWith(':') ? [text, detail] : [text, detail];
  return (
    <div className="step">
      <div className="step-num">{number}</div>
      <div className="step-text">
        <strong>{prefix}</strong> — {suffix}
      </div>
    </div>
  );
}

export default App;
