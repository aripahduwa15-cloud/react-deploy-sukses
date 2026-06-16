import React, { useState, useEffect } from 'react';
import DOMPurify from 'dompurify';
import axios from 'axios';

function App() {
  const [input, setInput] = useState("");

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:4000/api/data", { input }, {
      withCredentials: true
    });
    alert(res.data.message);
  };

  useEffect(() => {
    axios.get('http://localhost:4000/api/csrf-token', { withCredentials: true })
      .then(res => {
        axios.defaults.headers.post['X-CSRF-Token'] = res.data.csrfToken;
      });
  }, []);

  return (
    <div>
      <h1>Aplikasi Aman</h1>
      <textarea value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={handleSubmit}>Kirim</button>

      <h3>Output Aman (Disanitasi)</h3>
      <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(input) }} />
    </div>
  );
}

export default App;
