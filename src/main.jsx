import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

const root = document.getElementById('root')
const show = (e) => { root.innerText = String(e?.stack || e) }

Promise.all([
  import('./App.jsx'),
  import('./components/CartContext.jsx'),
])
  .then(([{ default: App }, { CartProvider }]) => {
    createRoot(root, { onUncaughtError: show, onCaughtError: show }).render(
      <BrowserRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </BrowserRouter>
    )
  })
  .catch(show)