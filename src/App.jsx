import { useMemo, useState } from 'react'
import { stats, salesByMonth, customers, orders } from './data.js'

export default function App() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const max = Math.max(...salesByMonth.map((s) => s.sales))
  const filtered = useMemo(() => customers.filter((c) => (status === 'All' || c.status === status) && (c.name + c.city).toLowerCase().includes(query.toLowerCase())), [query, status])

  return (
    <div className="layout">
      <aside>
        <h1>Naseem CRM</h1>
        <nav><a className="active">Dashboard</a><a>Customers</a><a>Orders</a><a>Reports</a><a>Settings</a></nav>
        <p className="by">Built by Muhammad Naseem<br />Full Stack Developer</p>
      </aside>
      <main>
        <header>
          <div><h2>Sales Dashboard</h2><p>Customers, orders and revenue in one place.</p></div>
          <input placeholder="Search customers..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </header>
        <section className="cards">
          {stats.map((s) => (<article key={s.label}><span>{s.label}</span><strong>{s.value}</strong><em>{s.change} this month</em></article>))}
        </section>
        <section className="panel">
          <h3>Monthly Sales</h3>
          <div className="chart">
            {salesByMonth.map((s) => (<div key={s.month} className="bar-wrap"><div className="bar" style={{ height: `${(s.sales / max) * 100}%` }} /><small>{s.month}</small></div>))}
          </div>
        </section>
        <section className="panel">
          <div className="row"><h3>Customers</h3>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {['All', 'Active', 'Pending', 'Inactive'].map((s) => (<option key={s}>{s}</option>))}
            </select>
          </div>
          <table>
            <thead><tr><th>Name</th><th>City</th><th>Orders</th><th>Total Spent</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map((c) => (<tr key={c.id}><td>{c.name}</td><td>{c.city}</td><td>{c.orders}</td><td>Rs {c.spent.toLocaleString()}</td><td><span className={`badge ${c.status.toLowerCase()}`}>{c.status}</span></td></tr>))}
              {filtered.length === 0 && (<tr><td colSpan="5">No customers match your search.</td></tr>)}
            </tbody>
          </table>
        </section>
        <section className="panel">
          <h3>Recent Orders</h3>
          <table>
            <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Payment</th></tr></thead>
            <tbody>
              {orders.map((o) => (<tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>Rs {o.total.toLocaleString()}</td><td><span className={`badge ${o.payment.toLowerCase()}`}>{o.payment}</span></td></tr>))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  )
}
