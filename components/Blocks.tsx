import type { Block } from '@/lib/projects'

const ROMAN = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.', 'vii.', 'viii.']

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}>{b.text}</p>
          case 'placeholder':
            return (
              <p key={i} className="placeholder">
                {b.text}
              </p>
            )
          case 'list':
            return (
              <ol key={i} className="numbered">
                {b.items.map((item, j) => (
                  <li key={j}>
                    <span className="n" aria-hidden="true">
                      {ROMAN[j]}
                    </span>
                    <span>
                      {item.lead && <strong>{item.lead}</strong>} {item.text}
                    </span>
                  </li>
                ))}
              </ol>
            )
          case 'bars':
            return (
              <figure key={i} className="bars">
                <div className="bars-plot" role="img" aria-label={b.label}>
                  {b.bars.map((bar) => (
                    <div key={bar.label} className={`bar${bar.emphasis ? ' em' : ''}`} aria-hidden="true">
                      <span>{bar.display}</span>
                      <i style={{ height: `${(bar.value / b.max) * 85}%` }} />
                    </div>
                  ))}
                </div>
                <div className="bars-axis" aria-hidden="true">
                  {b.bars.map((bar) => (
                    <span key={bar.label}>{bar.label}</span>
                  ))}
                </div>
                <figcaption>{b.caption}</figcaption>
              </figure>
            )
          case 'trail':
            return (
              <ol key={i} className="trail">
                {b.steps.map((step) => (
                  <li key={step.label}>
                    <p className="label trail-label">{step.label}</p>
                    <h3 className="trail-title">{step.title}</h3>
                    <blockquote className="trail-quote">{step.quote}</blockquote>
                    <p className="trail-foot">
                      <span className="mono">{step.fact}</span>
                      <a href={step.href} target="_blank" rel="noreferrer">
                        {step.linkText} ↗
                      </a>
                    </p>
                  </li>
                ))}
              </ol>
            )
          case 'board':
            return (
              <figure key={i} className="board">
                <div className="board-head">
                  <span className="label">{b.title}</span>
                  <span className="label">{b.tickets.length} tickets</span>
                </div>
                {b.tickets.map((t, j) => (
                  <details key={t.id} className="ticket" open={j === 0}>
                    <summary>
                      <span className="ticket-id mono">{t.id}</span>
                      <span className="ticket-title">{t.title}</span>
                      <span className="ticket-tags">
                        <span className="tag mono">{t.kind}</span>
                        <span className="tag tag-route mono">{t.route}</span>
                      </span>
                    </summary>
                    <ol className="trace">
                      <li>
                        <span className="label">Agent · investigates</span>
                        <p>{t.agent}</p>
                      </li>
                      <li>
                        <span className="label">Reviewer agent · decides</span>
                        <p>{t.reviewer}</p>
                      </li>
                      <li>
                        <span className="label">Me · approve or take over</span>
                        <p>{t.me}</p>
                      </li>
                      <li className="trace-out">
                        <span className="label">Outcome</span>
                        <p>
                          <a href={t.href} target="_blank" rel="noreferrer">
                            {t.outcome} ↗
                          </a>
                        </p>
                      </li>
                    </ol>
                  </details>
                ))}
                <figcaption>{b.note}</figcaption>
              </figure>
            )
          case 'table':
            return (
              <div key={i} className="table-wrap">
                <table className={`table${b.align === 'left' ? ' left' : ''}`}>
                  <caption>{b.caption}</caption>
                  <thead>
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r}>
                        {row.cells.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={c} className={row.emphasis?.includes(c) ? 'em' : undefined}>
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}
