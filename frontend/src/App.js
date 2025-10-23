import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { MainContainer } from './components/StyledUI';

function App() {
  return (
    <MainContainer>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </MainContainer>
  );
}

export default App;
