import { Allotment } from 'allotment';
import 'allotment/dist/style.css';
import { Toolbar } from './Toolbar';
import { Toolbox } from './Toolbox';
import { EditorCanvas } from './EditorCanvas';
import { Inspector } from './Inspector';
import { DataSimulator } from '../viewer/DataSimulator';
import { useEditorStore } from '../../store/editorStore';
import { useKeyboard } from '../../hooks';

export function EditorLayout() {
  useKeyboard();
  const mode = useEditorStore((s) => s.mode);

  return (
    <div className="editor-layout">
      <Toolbar />
      <div className="editor-main">
        <Allotment>
          {/* Toolbox - only in edit mode */}
          {mode === 'edit' && (
            <Allotment.Pane preferredSize={320} minSize={260} maxSize={500}>
              <Toolbox />
            </Allotment.Pane>
          )}

          {/* Canvas */}
          <Allotment.Pane>
            <EditorCanvas />
          </Allotment.Pane>

          {/* Inspector - only in edit mode */}
          {mode === 'edit' && (
            <Allotment.Pane preferredSize={340} minSize={280} maxSize={500}>
              <Inspector />
            </Allotment.Pane>
          )}
        </Allotment>
      </div>
      <DataSimulator />
    </div>
  );
}
