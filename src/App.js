import { useState } from 'react';
import './App.css';
import InputPanel from './components/InputPanel';
import Loader from './components/Loader';
import ResultPanel from './components/ResultPanel';
import { analyzeError } from './services/analyzeError';

function App() {
  const [errorText, setErrorText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    console.log('Submitting error for analysis:', errorText);
    if (!errorText.trim()) {
      setError('Please paste an error or stack trace before analyzing.');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await analyzeError(errorText);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Something went wrong while analyzing the error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Error Analyzer</h1>
        <p>Paste a stack trace or runtime error and get a concise analysis.</p>
      </header>

      <main className="app-main">
        <InputPanel
          value={errorText}
          onChange={(event) => {
            setErrorText(event.target.value);
            if (error) {
              setError('');
            }
          }}
          onSubmit={handleSubmit}
          loading={loading}
          disabled={!errorText.trim()}
        />

        {loading ? <Loader /> : <ResultPanel result={result} error={error} />}
      </main>
    </div>
  );
}

export default App;
