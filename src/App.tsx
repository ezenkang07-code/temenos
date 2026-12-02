import { Footer, Header } from './commons';
import { MainPage } from './pages/MainPage';

export function App() {
  return (
    <div id="top">
      <Header variant="kv" />
      <MainPage />
      <Footer />
    </div>
  );
}

export default App;
