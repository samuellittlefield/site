import type { Project } from '@/lib/projects'

type FlowData = NonNullable<Project['flow']>

const numerals = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii']

export default function Flow({ flow }: { flow: FlowData }) {
  return (
    <figure className="flow">
      <ol className="flow-steps">
        {flow.steps.map((step, i) => (
          <li key={step.name} className={`flow-step flow-step--${step.kind}`}>
            <span className="flow-no mono">{numerals[i]}.</span>
            <span className="flow-dot" aria-hidden="true" />
            <span className="flow-name">{step.name}</span>
            <span className="flow-actor mono">{step.actor}</span>
          </li>
        ))}
      </ol>
      <div className="flow-foot">
        <figcaption>{flow.caption}</figcaption>
        <p className="flow-legend mono" aria-hidden="true">
          <span className="flow-key flow-key--claude">{flow.legend.claude}</span>
          <span className="flow-key flow-key--people">{flow.legend.people}</span>
        </p>
      </div>
    </figure>
  )
}
