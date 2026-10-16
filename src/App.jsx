import { useState, useEffect } from 'react'

function App() {
  const [helloWorld, setHelloWorld] = useState();

  useEffect(() => {
    fetch('/api/hello-world')
      .then(response => response.text())
      .then(data => setHelloWorld(data));
  }, []);

  return (
    <>
      <p>Test: { helloWorld }</p>
    </>
  )
}

export default App
