import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(


    <div className='flex flex-col items-center justify-center h-screen w-full bg-[linear-gradient(to_right,red,blue),linear-gradient(to_bottom,yellow,green)] bg-blend-hue'>
    <App />
  </div>
 
)
