// tone: good, warning, critical or neutral
export default function StatusTag({ tone = 'neutral', children }) {
  return <span className={`status-tag status-${tone}`}>{children}</span>
}
