import React, { useState } from 'react';

interface FeedbackSectionProps {
  onSubmit: (feedback: string) => Promise<string>;
}

const FeedbackSection: React.FC<FeedbackSectionProps> = ({ onSubmit }) => {
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim() === '') {
      setStatus('error');
      setMessage('Lütfen bir geri bildirim girin.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const responseMessage = await onSubmit(feedback);
      setStatus('success');
      setMessage(responseMessage);
      setFeedback(''); // Clear input on success
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || "Geri bildirim gönderilirken bir hata oluştu.");
    }
  };

  return (
    <section className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4 text-slate-700">✍️ Geri Bildirim</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Uygulama hakkındaki düşüncelerinizi, önerilerinizi veya karşılaştığınız sorunları buraya yazın..."
          className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[100px] bg-white text-slate-900"
          rows={4}
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="mt-4 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {status === 'loading' ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Gönderiliyor...
            </>
          ) : (
            '📨 Gönder'
          )}
        </button>
        {message && (
          <p className={`mt-4 text-sm text-center p-3 rounded-md ${
              status === 'success' ? 'bg-green-100 text-green-800' :
              status === 'error' ? 'bg-red-100 text-red-800' : ''
            }`}>{message}
          </p>
        )}
      </form>
    </section>
  );
};

export default FeedbackSection;