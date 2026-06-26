function ResultPanel({ result, error }) {
  if (error) {
    return (
      <div className="panel result-panel error-state">
        <h2>Analysis unavailable</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="panel result-panel">
      <h2>Analysis Result</h2>
      <div className="result-section">
        <h3>Root Cause</h3>
        <p>{result.cause || 'No root cause identified.'}</p>
      </div>
      <div className="result-section">
        <h3>Explanation</h3>
        <p>{result.explanation || 'No explanation available.'}</p>
      </div>
      <div className="result-section">
        <h3>Suggested Fix</h3>
        <p>{result.fix || 'No suggested fix available.'}</p>
      </div>
      {result.code ? (
        <div className="result-section">
          <h3>Code Snippet</h3>
          <pre>{result.code}</pre>
        </div>
      ) : null}
    </div>
  );
}

export default ResultPanel;
