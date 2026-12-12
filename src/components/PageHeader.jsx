/**
 * Consistent top header bar for portal and dashboard views with an optional right-side action slot.
 */
function PageHeader({ tag, title, subtitle, action }) {
  return (
    <div className="page-header-bar">
      <div>
        {tag && <span className="section-tag">{tag}</span>}
        <h1>{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  )
}

export default PageHeader
