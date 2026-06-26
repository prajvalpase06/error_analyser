import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { analyzeError } from './services/analyzeError';

jest.mock('./services/analyzeError', () => ({
  analyzeError: jest.fn(),
}));

test('renders the analyzer UI with a disabled action when input is empty', () => {
  render(<App />);

  expect(screen.getByText(/error analyzer/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/paste an error or stack trace/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /analyze error/i })).toBeDisabled();
});

test('shows the analysis result after a successful request', async () => {
  analyzeError.mockResolvedValue({
    cause: 'Missing dependency',
    explanation: 'The app tried to read a property before the dependency was loaded.',
    fix: 'Install the dependency and re-run the app.',
    code: 'npm install dependency-name',
  });

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/paste an error or stack trace/i), {
    target: { value: 'Cannot read property of undefined' },
  });

  fireEvent.click(screen.getByRole('button', { name: /analyze error/i }));

  expect(await screen.findByText(/root cause/i)).toBeInTheDocument();
  expect(await screen.findByText(/missing dependency/i)).toBeInTheDocument();
  expect(screen.getByText(/install the dependency and re-run the app/i)).toBeInTheDocument();
});
