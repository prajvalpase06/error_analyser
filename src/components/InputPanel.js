function InputPanel({ value, onChange, onSubmit, loading, disabled }) {
  return (
    <div className="panel input-panel">
      <label htmlFor="error-input" className="panel-title">
        Paste an error or stack trace
      </label>
      <textarea
        id="error-input"
        placeholder="Paste an error or stack trace"
        value={value}
        onChange={onChange}
        rows={10}
      />
      <button type="button" onClick={onSubmit} disabled={disabled || loading}>
        {loading ? 'Analyzing...' : 'Analyze Error'}
      </button>
    </div>
  );
}

export default InputPanel;
