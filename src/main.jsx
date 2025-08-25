import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import TodoItem from './todoItem'
// import Counter from './counter'
import TicTac from './ticTac'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TicTac />
    <div className='text-3xl'>I am working fine</div>
  </StrictMode>,
)
