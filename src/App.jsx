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
};

const requiredFields = [
  'process',
  'line',
  'product',
  'shift',
  'owner',
];

const processStages = ['Lavagem', 'Envase', 'Tampagem', 'Rotulagem', 'Inspecao', 'Paletizacao'];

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

  requiredFields.forEach((field) => {
    if (!String(values[field]).trim()) {
      nextErrors[field] = 'Campo obrigatorio';
    }
  });

  return nextErrors;
}

function FieldError({ children }) {
  if (!children) {
    return null;
  }

  return <span className="field-error">{children}</span>;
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
        <p>Selecione o contexto da linha para montar automaticamente as etapas do processo.</p>
      </section>

      <form className="analysis-form" onSubmit={handleSubmit} noValidate>
        <section className="form-section" aria-labelledby="general-info-title">
          <div className="section-heading">
            <h2 id="general-info-title">Contexto da analise</h2>
            <p>Os campos abaixo simulam uma configuracao inteligente para a linha de envase.</p>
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

function ProcessStagesScreen({ analysis }) {
  return (
    <main className="dashboard-shell">
      <section className="form-hero compact">
        <span className="header-badge">
          <BarChart3 size={16} />
          Linha de envase
        </span>
        <h1>Etapas do Processo</h1>
        <p>
          Fluxo montado automaticamente para {analysis.product} na {analysis.line}, turno{' '}
          {analysis.shift}.
        </p>
      </section>

      <section className="summary-panel">
        <h2>Resumo da analise</h2>
        <div className="summary-grid">
          <span>Linha</span>
          <strong>{analysis.line}</strong>
          <span>Produto</span>
          <strong>{analysis.product}</strong>
          <span>Turno</span>
          <strong>{analysis.shift}</strong>
          <span>Responsavel</span>
          <strong>{analysis.owner}</strong>
        </div>
      </section>

      <section className="process-flow-panel" aria-labelledby="process-flow-title">
        <h2 id="process-flow-title">Etapas geradas para a linha</h2>
        <div className="process-flow">
          {processStages.map((stage, index) => (
            <React.Fragment key={stage}>
              <div className="process-step">{stage}</div>
              {index < processStages.length - 1 && <div className="process-arrow">↓</div>}
            </React.Fragment>
          ))}
        </div>
      </section>
    </main>
  );
}

function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [analysisDraft, setAnalysisDraft] = useState(null);

  function handleContinue(formData) {
    setAnalysisDraft(formData);
    setCurrentScreen('process-stages');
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

  if (currentScreen === 'process-stages' && analysisDraft) {
    return (
      <>
        <AppNav
          currentScreen={currentScreen}
          onDashboard={showDashboard}
          onNewAnalysis={showNewAnalysis}
        />
        <ProcessStagesScreen analysis={analysisDraft} />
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
