import './App.css';
import Home from './Components/Home/Home';

function App({ videos }) {
  return (
    <div className="h-full w-full" onContextMenu={event => event.preventDefault()}>
      <Home videos={videos} />
    </div>
  );
}

export default App;
