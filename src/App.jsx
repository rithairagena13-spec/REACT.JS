import { useState } from 'react'
import Popup from './components/popup';

function App() {
  const [count, setCount] = useState(0)
   const [isPopupOpen, setIsPopupOpen] = useState(false)
  return (
    <>
      <div>
        <h2>{count}</h2>
    <button onClick={() => setCount(count + 1)}>
      increase

    </button>
    

    <button onClick={() => setCount(count - 1)}>
    decrease
  </button>
</div>
  <div className="App" style={{ padding: '50px', textAlign: 'center' }}>
    <h1>React Popup Example</h1>
    <button onClick={() => setIsPopupOpen(!isPopupOpen)}>Open Popup</button>

    <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}>
      <h2>Hello from the Pop-out!</h2>
      <p>This is the content of the popup.</p>
    </Popup>
  </div>
  
  </>
)
}

 


export default App;