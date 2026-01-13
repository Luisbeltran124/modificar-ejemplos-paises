import { useState, useEffect } from 'react'

function App() {
  const [paises, setPaises] = useState([]);

  useEffect(() => {
    // Usando la API con los filtros que pediste
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population')
      .then(res => res.json())
      .then(data => {
        const ordenados = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        setPaises(ordenados);
      });
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Información Mundial de Países</h1>
      
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead style={{ backgroundColor: '#2c3e50', color: 'white' }}>
          <tr>
            <th>Bandera</th>
            <th>Nombre</th>
            <th>Capital</th>
            <th>Moneda</th>
            <th>Idiomas</th>
            <th>Población</th>
          </tr>
        </thead>
        <tbody>
          {paises.map((pais, index) => (
            <tr key={index} style={{ textAlign: 'center' }}>
              <td>
                <img src={pais.flags.png} alt="flag" style={{ width: '60px', borderRadius: '4px' }} />
              </td>
              <td style={{ fontWeight: 'bold' }}>{pais.name.common}</td>
              <td>{pais.capital ? pais.capital[0] : 'N/A'}</td>
              <td>
                {pais.currencies ? Object.values(pais.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A'}
              </td>
              <td>
                {pais.languages ? Object.values(pais.languages).join(', ') : 'N/A'}
              </td>
              <td>{pais.population.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App