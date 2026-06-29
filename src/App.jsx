import React from 'react';
import { AlertTriangle, BarChart3, Clock3, Factory, Gauge } from 'lucide-react';

const metrics = [
  {
    title: 'Processos analisados',
    value: '48',
    detail: 'Linhas acompanhadas no mes',
    icon: Factory,
    tone: 'blue',
  },
  {
    title: 'Gargalos criticos',
    value: '7',
    detail: 'Ocorrencias com alta prioridade',
    icon: AlertTriangle,
    tone: 'red',
  },
  {
    title: 'Eficiencia media',
    value: '82,4%',
    detail: 'Resultado consolidado',
    icon: Gauge,
    tone: 'green',
  },
  {
    title: 'Perda estimada',
    value: '126h',
    detail: 'Horas produtivas impactadas',
    icon: Clock3,
    tone: 'amber',
  },
];

const analyses = [
  {
    process: 'Envase L3',
    bottleneck: 'Paradas nao planejadas',
    efficiency: '74%',
    loss: '38h',
    status: 'Critico',
  },
  {
    process: 'Setup Prensa A',
    bottleneck: 'Troca de ferramental',
    efficiency: '79%',
    loss: '27h',
    status: 'Atencao',
  },
  {
    process: 'Inspecao final',
    bottleneck: 'Retrabalho e refugo',
    efficiency: '81%',
    loss: '21h',
    status: 'Atencao',
  },
  {
    process: 'Corte CNC 02',
    bottleneck: 'Fila entre etapas',
    efficiency: '88%',
    loss: '16h',
    status: 'Monitorado',
  },
];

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

function App() {
  return (
    <main className="dashboard-shell">
      <section className="dashboard-header">
        <div>
          <span className="header-badge">
            <BarChart3 size={16} />
            Dashboard
          </span>
          <h1>GargaFlow IA</h1>
          <p>Assistente para Analise de Gargalos Industriais</p>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Indicadores do dashboard">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} metric={metric} />
        ))}
      </section>

      <section className="table-panel" aria-labelledby="latest-analyses-title">
        <div className="panel-heading">
          <div>
            <h2 id="latest-analyses-title">Ultimas analises</h2>
            <p>Dados simulados fixos para visualizacao inicial do dashboard.</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Processo</th>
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

export default App;
