import './App.css'

import Demo from './Demo'
import Home from './component/home'
import Mobiles from './component/mobiles'
import Clothing from './component/clothing'
import Welcome from './component/Welcome'

function App() {
  let name = "Sahil";
  let a = 5;
  let b = 6;
  let add = a + b;

  return (
    <>
      <h1>Root Component (App.jsx)</h1>
      <h1>Hello Welcome {name}</h1>
      <h2>Sum = {add}</h2>

      <Demo />
      <Welcome/>
      <Home />
      <Mobiles />
      <Clothing />
    </>
  )
}

export default App