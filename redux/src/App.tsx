import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ReduxCount from './components/reduxCount'
import Pokemon from './components/pokemon'
import Dashboard from './components/Dashboard'
import PokemonList from './components/PokemonList'
import { pokemonApi } from './services/pokemon';
import { useDispatch } from "react-redux";
import PokemonInfinite from './components/PokemonInfinite'

function App() {
  const [count_default, setCount_default] = useState(0)
  const dispatch = useDispatch();

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
         <div className="text-3xl font-bold underline">
          Hello world!
        </div>

        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount_default((count_default) => count_default + 1)}>
          count is {count_default}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <button onClick={() => dispatch(pokemonApi.util.resetApiState())}>
        Reset API State
      </button>

      {/* <PokemonInfinite/>
      <PokemonList/>
      <Dashboard/> */}
      
      <Pokemon pokemon='bulbasaur'/>
      <ReduxCount/>
    </>
  )
}

export default App
