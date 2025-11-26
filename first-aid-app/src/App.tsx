import { GameScreen } from './components/GameScreen';
import { cprScenario } from './games/cprScenario';
import './App.css';

function App() {
  return (
    <div className="app">
      <GameScreen scenario={cprScenario} />
    </div>
  );
}

export default App;
