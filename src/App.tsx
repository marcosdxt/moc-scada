import { useEffect } from 'react';
import { EditorLayout } from './components/editor/EditorLayout';
import { registerAllWidgets } from './components/widgets/registerAll';
import './App.css';

function App() {
  useEffect(() => {
    registerAllWidgets();
  }, []);

  return <EditorLayout />;
}

export default App;
