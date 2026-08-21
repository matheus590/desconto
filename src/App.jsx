import TagDesconto from "./components/TagDesconto";
import './App.css';

function App() {
  return (
  <div className="desconto">
    <TagDesconto porcentagem={20} />
    <TagDesconto porcentagem={50} />
  </div>
  );
}

export default App;