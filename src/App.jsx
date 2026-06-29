import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, BarChart3, Clock3, Factory, Gauge, PlusCircle } from 'lucide-react';

const metrics = [
  {
    title: 'Etapas analisadas',
    value: '6',
    detail: 'Linha de envase PET 600ml',
    icon: Factory,
    tone: 'blue',
  },
  {
    title: 'Gargalos criticos',
    value: '3',
    detail: 'Enchedora, tampadora e rotuladora',
    icon: AlertTriangle,
    tone: 'red',
  },
  {
    title: 'Eficiencia media',
    value: '84,2%',
    detail: 'Desempenho do turno atual',
    icon: Gauge,
    tone: 'green',
  },
  {
    title: 'Perda estimada',
    value: '18.400 un',
    detail: 'Garrafas nao envasadas',
    icon: Clock3,
    tone: 'amber',
  },
];

const analyses = [
  {
    process: 'Enchedora',
    bottleneck: 'Microparadas por variacao de pressao',
    efficiency: '78%',
    loss: '7.200 un',
    status: 'Critico',
  },
  {
    process: 'Tampadora',
    bottleneck: 'Falha no alimentador de tampas',
    efficiency: '81%',
    loss: '5.100 un',
    status: 'Critico',
  },
  {
    process: 'Rotuladora',
    bottleneck: 'Troca frequente de bobina',
    efficiency: '86%',
    loss: '3.400 un',
    status: 'Atencao',
  },
  {
    process: 'Embalagem final',
    bottleneck: 'Acumulo na esteira de packs',
    efficiency: '91%',
    loss: '1.600 un',
    status: 'Monitorado',
  },
];

const initialAnalysisForm = {
  process: 'Envase de bebidas',
  line: 'Linha 03',
  product: 'Refrigerante 2L',
  shift: '2o',
  owner: 'Rafaela',
  analysisDate: '2026-06-29',
  productionGoal: '120000',
  actualProduction: '101600',
  availableTime: '480',
  stoppedTime: '42',
  generalScrap: '1.8',
  averageSetup: '25',
};

const analysisRequiredFields = [
  'process',
  'line',
  'product',
  'shift',
  'owner',
  'analysisDate',
  'productionGoal',
  'actualProduction',
  'availableTime',
  'stoppedTime',
  'generalScrap',
  'averageSetup',
];

const numericAnalysisFields = [
  'productionGoal',
  'actualProduction',
  'availableTime',
  'stoppedTime',
  'generalScrap',
  'averageSetup',
];

const stageNames = ['Lavagem', 'Envase', 'Tampagem', 'Rotulagem', 'Inspecao', 'Paletizacao'];

const initialStageRows = stageNames.map((name) => ({
  name,
  expectedTime: '',
  realTime: '',
  stops: '',
  scrapPercent: '',
  notes: '',
}));

const stageRequiredFields = ['expectedTime', 'realTime', 'stops', 'scrapPercent'];

function MetricCard({ metric }) {
  const Icon = metric.icon;

  return (
    <article className={`metric-card ${metric.tone}`}>
      <div className="metric-icon" aria-hidden="true">
        <Icon size={22} />
      </div>
      <div>
        <p>{metric.title}</p>
        <strong>{metric.value}</strong>
        <span>{metric.detail}</span>
      </div>
    </article>
  );
}

function AppNav({ currentScreen, onDashboard, onNewAnalysis }) {
  return (
    <nav className="app-nav" aria-label="Navegacao principal">
      <button
        className={currentScreen === 'dashboard' ? 'active' : ''}
        type="button"
        onClick={onDashboard}
      >
        <BarChart3 size={17} />
        Dashboard
      </button>
      <button
        className={currentScreen === 'new-analysis' ? 'active' : ''}
        type="button"
        onClick={onNewAnalysis}
      >
        <PlusCircle size={17} />
        Nova analise
      </button>
    </nav>
  );
}

function FieldError({ children }) {
  if (!children) {
    return null;
  }

  return <span className="field-error">{children}</span>;
}

function Dashboard({ onNewAnalysis }) {
  return (
    <main className="dashboard-shell">
      <section className="dashboard-header">
        <div>
          <span className="header-badge">
            <BarChart3 size={16} />
            Linha de envase de bebidas
          </span>
          <h1>GargaFlow IA</h1>
          <p>Assistente para analise de gargalos na linha de envase de bebidas.</p>
        </div>
        <button className="primary-action" type="button" onClick={onNewAnalysis}>
          <PlusCircle size={18} />
          Nova analise de envase
        </button>
      </section>

      <section className="metrics-grid" aria-label="Indicadores da linha de envase">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} metric={metric} />
        ))}
      </section>

      <section className="table-panel" aria-labelledby="latest-analyses-title">
        <div className="panel-heading">
          <div>
            <h2 id="latest-analyses-title">Ultimas analises da linha</h2>
            <p>Dados simulados da linha de envase de bebidas, do abastecimento ao pallet.</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Etapa</th>
                <th>Gargalo identificado</th>
                <th>Eficiencia</th>
                <th>Perda</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {analyses.map((analysis) => (
                <tr key={analysis.process}>
                  <td>{analysis.process}</td>
                  <td>{analysis.bottleneck}</td>
                  <td>{analysis.efficiency}</td>
                  <td>{analysis.loss}</td>
                  <td>
                    <span className={`status ${analysis.status.toLowerCase()}`}>
                      {analysis.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function validateAnalysisForm(values) {
  const nextErrors = {};

  analysisRequiredFields.forEach((field) => {
    if (!String(values[field]).trim()) {
      nextErrors[field] = 'Campo obrigatorio';
    }
  });

  numericAnalysisFields.forEach((field) => {
    const value = Number(values[field]);

    if (String(values[field]).trim() && (!Number.isFinite(value) || value < 0)) {
      nextErrors[field] = 'Informe um numero positivo';
    }
  });

  return nextErrors;
}

function NewAnalysisScreen({ onContinue }) {
  const [formData, setFormData] = useState(initialAnalysisForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: '',
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateAnalysisForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onContinue(formData);
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="form-hero">
        <span className="header-badge">
          <Factory size={16} />
          Nova analise de envase
        </span>
        <h1>Nova analise</h1>
        <p>Selecione o contexto e informe os dados gerais da linha antes de registrar cada etapa.</p>
      </section>

      <form className="analysis-form" onSubmit={handleSubmit} noValidate>
        <section className="form-section" aria-labelledby="general-info-title">
          <div className="section-heading">
            <h2 id="general-info-title">Contexto da analise</h2>
            <p>Dados que serao usados no resumo da tela Etapas da Linha de Envase.</p>
          </div>

          <div className="form-grid">
            <label className="span-2">
              Processo
              <select name="process" value={formData.process} onChange={handleChange}>
                <option value="Envase de bebidas">Envase de bebidas</option>
                <option value="Envase carbonatado">Envase carbonatado</option>
                <option value="Envase nao carbonatado">Envase nao carbonatado</option>
              </select>
              <FieldError>{errors.process}</FieldError>
            </label>

            <label>
              Linha
              <select name="line" value={formData.line} onChange={handleChange}>
                <option value="Linha 01">Linha 01</option>
                <option value="Linha 02">Linha 02</option>
                <option value="Linha 03">Linha 03</option>
                <option value="Linha 04">Linha 04</option>
              </select>
              <FieldError>{errors.line}</FieldError>
            </label>

            <label>
              Produto
              <select name="product" value={formData.product} onChange={handleChange}>
                <option value="Refrigerante 2L">Refrigerante 2L</option>
                <option value="Refrigerante 600ml">Refrigerante 600ml</option>
                <option value="Agua com gas 500ml">Agua com gas 500ml</option>
                <option value="Suco 1L">Suco 1L</option>
              </select>
              <FieldError>{errors.product}</FieldError>
            </label>

            <label>
              Turno
              <select name="shift" value={formData.shift} onChange={handleChange}>
                <option value="1o">1o</option>
                <option value="2o">2o</option>
                <option value="3o">3o</option>
              </select>
              <FieldError>{errors.shift}</FieldError>
            </label>

            <label>
              Responsavel
              <select name="owner" value={formData.owner} onChange={handleChange}>
                <option value="Rafaela">Rafaela</option>
                <option value="Carlos">Carlos</option>
                <option value="Marina">Marina</option>
                <option value="Operacao turno">Operacao turno</option>
              </select>
              <FieldError>{errors.owner}</FieldError>
            </label>

            <label>
              Data
              <input
                name="analysisDate"
                type="date"
                value={formData.analysisDate}
                onChange={handleChange}
              />
              <FieldError>{errors.analysisDate}</FieldError>
            </label>

            <label>
              Meta de producao
              <input
                name="productionGoal"
                type="number"
                min="0"
                value={formData.productionGoal}
                onChange={handleChange}
              />
              <FieldError>{errors.productionGoal}</FieldError>
            </label>

            <label>
              Producao realizada
              <input
                name="actualProduction"
                type="number"
                min="0"
                value={formData.actualProduction}
                onChange={handleChange}
              />
              <FieldError>{errors.actualProduction}</FieldError>
            </label>

            <label>
              Tempo disponivel
              <input
                name="availableTime"
                type="number"
                min="0"
                value={formData.availableTime}
                onChange={handleChange}
              />
              <FieldError>{errors.availableTime}</FieldError>
            </label>

            <label>
              Tempo parado
              <input
                name="stoppedTime"
                type="number"
                min="0"
                value={formData.stoppedTime}
                onChange={handleChange}
              />
              <FieldError>{errors.stoppedTime}</FieldError>
            </label>

            <label>
              Refugo geral
              <input
                name="generalScrap"
                type="number"
                min="0"
                step="0.01"
                value={formData.generalScrap}
                onChange={handleChange}
              />
              <FieldError>{errors.generalScrap}</FieldError>
            </label>

            <label>
              Tempo medio de setup
              <input
                name="averageSetup"
                type="number"
                min="0"
                value={formData.averageSetup}
                onChange={handleChange}
              />
              <FieldError>{errors.averageSetup}</FieldError>
            </label>
          </div>
        </section>

        <div className="form-actions">
          <button type="submit">
            Continuar
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </main>
  );
}

function validateStages(stages) {
  const nextErrors = {};

  stages.forEach((stage, index) => {
    stageRequiredFields.forEach((field) => {
      if (!String(stage[field]).trim()) {
        nextErrors[`${index}-${field}`] = 'Campo obrigatorio';
        return;
      }

      const value = Number(stage[field]);

      if (!Number.isFinite(value) || value < 0) {
        nextErrors[`${index}-${field}`] = 'Informe um numero positivo';
      }
    });
  });

  return nextErrors;
}

function StageCard({ stage, index, errors, onChange }) {
  function updateField(event) {
    onChange(index, event.target.name, event.target.value);
  }

  return (
    <article className="stage-card">
      <header className="stage-card-header">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <h2>{stage.name}</h2>
      </header>

      <div className="stage-form-grid">
        <label>
          Tempo esperado (min)
          <input
            name="expectedTime"
            type="number"
            min="0"
            value={stage.expectedTime}
            onChange={updateField}
          />
          <FieldError>{errors[`${index}-expectedTime`]}</FieldError>
        </label>

        <label>
          Tempo real (min)
          <input
            name="realTime"
            type="number"
            min="0"
            value={stage.realTime}
            onChange={updateField}
          />
          <FieldError>{errors[`${index}-realTime`]}</FieldError>
        </label>

        <label>
          Numero de paradas
          <input name="stops" type="number" min="0" value={stage.stops} onChange={updateField} />
          <FieldError>{errors[`${index}-stops`]}</FieldError>
        </label>

        <label>
          Percentual de refugo
          <input
            name="scrapPercent"
            type="number"
            min="0"
            step="0.01"
            value={stage.scrapPercent}
            onChange={updateField}
          />
          <FieldError>{errors[`${index}-scrapPercent`]}</FieldError>
        </label>

        <label className="span-2">
          Observacoes
          <textarea name="notes" value={stage.notes} onChange={updateField} />
        </label>
      </div>
    </article>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="summary-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function FillingLineStagesScreen({ analysis, onGenerateAnalysis }) {
  const [stages, setStages] = useState(initialStageRows);
  const [errors, setErrors] = useState({});

  function handleStageChange(index, field, value) {
    setStages((current) =>
      current.map((stage, stageIndex) =>
        stageIndex === index
          ? {
              ...stage,
              [field]: value,
            }
          : stage,
      ),
    );

    const errorKey = `${index}-${field}`;

    if (errors[errorKey]) {
      setErrors((current) => ({
        ...current,
        [errorKey]: '',
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateStages(stages);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onGenerateAnalysis(stages);
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="form-hero compact">
        <span className="header-badge">
          <Factory size={16} />
          Linha de envase
        </span>
        <h1>Etapas da Linha de Envase</h1>
        <p>Registre o desempenho de cada etapa do processo produtivo.</p>
      </section>

      <section className="analysis-summary-card" aria-label="Resumo da analise">
        <SummaryItem label="Linha" value={analysis.line} />
        <SummaryItem label="Produto" value={analysis.product} />
        <SummaryItem label="Turno" value={analysis.shift} />
        <SummaryItem label="Responsavel" value={analysis.owner} />
        <SummaryItem label="Data da analise" value={analysis.analysisDate} />
        <SummaryItem label="Meta de producao" value={analysis.productionGoal} />
        <SummaryItem label="Producao realizada" value={analysis.actualProduction} />
        <SummaryItem label="Tempo disponivel" value={`${analysis.availableTime} min`} />
        <SummaryItem label="Tempo parado" value={`${analysis.stoppedTime} min`} />
        <SummaryItem label="Refugo geral" value={`${analysis.generalScrap}%`} />
        <SummaryItem label="Tempo medio de setup" value={`${analysis.averageSetup} min`} />
      </section>

      <form className="stages-form" onSubmit={handleSubmit} noValidate>
        <div className="stages-grid">
          {stages.map((stage, index) => (
            <StageCard
              key={stage.name}
              stage={stage}
              index={index}
              errors={errors}
              onChange={handleStageChange}
            />
          ))}
        </div>

        <div className="form-actions">
          <button type="submit">
            Gerar Analise
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </main>
  );
}

function ResultPendingScreen() {
  return (
    <main className="dashboard-shell">
      <section className="form-hero compact">
        <span className="header-badge">
          <BarChart3 size={16} />
          Resultado da Analise
        </span>
        <h1>Resultado da Analise</h1>
        <p>Rota preparada. A tela de resultado sera implementada na proxima etapa do projeto.</p>
      </section>
    </main>
  );
}

function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [analysisDraft, setAnalysisDraft] = useState(null);
  const [stageDraft, setStageDraft] = useState(null);

  function handleContinue(formData) {
    setAnalysisDraft(formData);
    setCurrentScreen('filling-line-stages');
  }

  function handleGenerateAnalysis(stages) {
    setStageDraft(stages);
    setCurrentScreen('analysis-result');
  }

  function showDashboard() {
    setCurrentScreen('dashboard');
  }

  function showNewAnalysis() {
    setCurrentScreen('new-analysis');
  }

  if (currentScreen === 'dashboard') {
    return (
      <>
        <AppNav
          currentScreen={currentScreen}
          onDashboard={showDashboard}
          onNewAnalysis={showNewAnalysis}
        />
        <Dashboard onNewAnalysis={showNewAnalysis} />
      </>
    );
  }

  if (currentScreen === 'filling-line-stages' && analysisDraft) {
    return (
      <>
        <AppNav
          currentScreen={currentScreen}
          onDashboard={showDashboard}
          onNewAnalysis={showNewAnalysis}
        />
        <FillingLineStagesScreen
          analysis={analysisDraft}
          onGenerateAnalysis={handleGenerateAnalysis}
        />
      </>
    );
  }

  if (currentScreen === 'analysis-result' && stageDraft) {
    return (
      <>
        <AppNav
          currentScreen={currentScreen}
          onDashboard={showDashboard}
          onNewAnalysis={showNewAnalysis}
        />
        <ResultPendingScreen />
      </>
    );
  }

  return (
    <>
      <AppNav
        currentScreen={currentScreen}
        onDashboard={showDashboard}
        onNewAnalysis={showNewAnalysis}
      />
      <NewAnalysisScreen onContinue={handleContinue} />
    </>
  );
}

export default App;
