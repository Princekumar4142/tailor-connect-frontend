const STATUS_STEPS = ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered'];

export default function OrderCard({ order, role, onUpdateStatus, onDispute }) {
  const badgeClass = `badge badge--status-${order.status.replace(/\s+/g, '')}`;
  const otherPartyName = role === 'customer' ? order.tailor?.user?.name : order.customer?.name;

  return (
    <div className="card" style={{ padding: 20, marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
        <div>
          <h3 style={{ fontSize: 17, marginBottom: 2 }}>{order.garmentType} — {order.orderType}</h3>
          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
            {role === 'customer' ? 'Tailor' : 'Customer'}: {otherPartyName || '—'}
          </div>
        </div>
        <span className={badgeClass}>{order.status}</span>
      </div>

      {order.description && <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginBottom: 10 }}>{order.description}</p>}

      {!STATUS_STEPS.includes(order.status) ? null : (
        <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
          {STATUS_STEPS.map((step, i) => {
            const currentIdx = STATUS_STEPS.indexOf(order.status);
            const active = i <= currentIdx;
            return (
              <div
                key={step}
                title={step}
                style={{
                  flex: 1,
                  height: 5,
                  borderRadius: 99,
                  background: active ? 'var(--brass)' : 'var(--bg-muted)',
                }}
              />
            );
          })}
        </div>
      )}

      <div className="num" style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12 }}>
        Placed {new Date(order.createdAt).toLocaleDateString()}
        {order.expectedCompletionDate ? ` · Expected by ${new Date(order.expectedCompletionDate).toLocaleDateString()}` : ''}
      </div>

      {role === 'tailor' && onUpdateStatus && !['Delivered', 'Cancelled', 'Disputed'].includes(order.status) && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {STATUS_STEPS.filter((s) => STATUS_STEPS.indexOf(s) === STATUS_STEPS.indexOf(order.status) + 1).map((next) => (
            <button key={next} className="btn btn-primary btn-sm btn-pill" onClick={() => onUpdateStatus(order._id, next)}>
              Mark as {next}
            </button>
          ))}
        </div>
      )}

      {role === 'customer' && onDispute && ['Accepted', 'In Progress', 'Ready', 'Delivered'].includes(order.status) && (
        <button className="btn btn-outline btn-sm btn-pill" style={{ marginTop: 4 }} onClick={() => onDispute(order._id)}>
          Raise a Dispute
        </button>
      )}

      {order.dispute?.isDisputed && (
        <div style={{ marginTop: 10, padding: 12, background: 'var(--danger-bg)', borderRadius: 8, fontSize: 13, color: 'var(--danger)' }}>
          Dispute: {order.dispute.reason} {order.dispute.resolution ? `— Resolved: ${order.dispute.resolution}` : '(pending mediation)'}
        </div>
      )}
    </div>
  );
}
