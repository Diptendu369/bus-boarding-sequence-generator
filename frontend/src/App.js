import React, { useState } from 'react';
import axios from 'axios';
import { Waves } from './components/ui/waves-background.jsx';

function App() {
  const [file, setFile] = useState(null);
  const [sequence, setSequence] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:8000/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setSequence(response.data.sequence);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred while processing the file');
      console.error('Error uploading file:', err);
    } finally {
      setLoading(false);
    }
  };

  // Sample data for demonstration
  const sampleData = [
    { Booking_ID: 101, Seats: 'A1,B1' },
    { Booking_ID: 120, Seats: 'A20,C2' },
    { Booking_ID: 115, Seats: 'B15,C15' },
  ];

  const downloadSampleFile = () => {
    const csvContent = [
      'Booking_ID,Seats',
      // Quote the Seats field so the comma-separated seats stay in ONE column
      ...sampleData.map(item => `${item.Booking_ID},"${item.Seats}"`)
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'sample_booking_data.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="relative min-h-screen">
      {/* base gradient backdrop */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(1200px 600px at 50% -10%, rgba(56,189,248,0.20), rgba(2,6,23,0) 60%), linear-gradient(180deg, #0b1220 0%, #0b1020 40%, #0a0f1a 100%)",
        }}
      />
      {/* shadcn waves background with softer intensity */}
      <div className="absolute inset-0 -z-10">
        <Waves
          lineColor="rgba(255,255,255,0.22)"
          backgroundColor="transparent"
          waveAmpX={24}
          waveAmpY={12}
          waveSpeedX={0.01}
          waveSpeedY={0.004}
        />
      </div>
      <header className="px-6 pt-10 pb-8">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
            Bus Boarding Sequence Generator
          </h1>
          <p className="mt-3 text-white/80">
            Optimize passenger boarding for a single front entry bus
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6">
        <section className="max-w-3xl mx-auto card p-6 md:p-8">
          <h2 className="text-xl font-semibold text-white mb-4">Upload Booking Data</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label" htmlFor="fileInput">Upload CSV or Excel file</label>
              <input
                id="fileInput"
                type="file"
                accept=".csv,.xlsx"
                onChange={handleFileChange}
                className="input"
              />
              <p className="mt-2 text-sm text-white/60">Columns required: <code>Booking_ID</code>, <code>Seats</code></p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={!file || loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? 'Processing…' : 'Generate Boarding Sequence'}
              </button>
              <button
                type="button"
                onClick={downloadSampleFile}
                className="btn-secondary"
              >
                Download Sample CSV
              </button>
            </div>
            {error && (
              <div className="rounded-md border border-red-400 bg-red-500/10 p-3 text-red-200">
                {error}
              </div>
            )}
          </form>
        </section>

        {sequence.length > 0 && (
          <section className="mt-8 card p-6 md:p-8">
            <h2 className="text-xl font-semibold text-white mb-4">Boarding Sequence</h2>
            <div className="overflow-x-auto">
              <table className="table min-w-full divide-y divide-white/10 text-sm">
                <thead>
                  <tr className="bg-white/10 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Sequence #</th>
                    <th className="px-4 py-3 text-left font-semibold">Booking ID</th>
                    <th className="px-4 py-3 text-left font-semibold">Seats</th>
                    <th className="px-4 py-3 text-left font-semibold">Farthest Seat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-white/90">
                  {sequence.map((item) => (
                    <tr key={item.booking_id} className="hover:bg-white/5">
                      <td className="px-4 py-3">{item.seq}</td>
                      <td className="px-4 py-3">{item.booking_id}</td>
                      <td className="px-4 py-3">{item.seats.join(', ')}</td>
                      <td className="px-4 py-3">{item.max_distance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="mt-8 max-w-3xl mx-auto card p-6 md:p-8">
          <h2 className="text-xl font-semibold text-white mb-3">How It Works</h2>
          <ol className="list-decimal list-inside space-y-1 text-white/90">
            <li>Upload a CSV or Excel file with booking data.</li>
            <li>The system computes the optimal boarding order.</li>
            <li>Passengers are ordered by their farthest seat from the entrance.</li>
            <li>In ties, smaller Booking_ID goes first.</li>
          </ol>
        </section>
      </main>

      <footer className="px-6 py-6 mt-10 text-center text-white/60">
        &copy; {new Date().getFullYear()} Bus Boarding Sequence Generator
      </footer>
    </div>
  );
}

export default App;
