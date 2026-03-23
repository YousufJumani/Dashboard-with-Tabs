import { useState } from 'react'

export default function App() {
  // Local state controls which dashboard tab is visible.
  const [tab, setTab] = useState('profile')

  return (
    <div className="container">
      <h1>Dashboard with Tabs</h1>
      <div className="row">
        <button onClick={() => setTab('profile')}>Profile</button>
        <button onClick={() => setTab('settings')}>Settings</button>
        <button onClick={() => setTab('orders')}>Orders</button>
      </div>
      <div className="card">
        {tab === 'profile' && <p>Profile info and bio.</p>}
        {tab === 'settings' && <p>App preferences and notifications.</p>}
        {tab === 'orders' && <p>Order #101, #102, #103.</p>}
      </div>
    </div>
  )
}
