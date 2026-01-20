import { useState,useEffect } from 'react'
import PlayerTable from './components/PlayerTable'
import { fetchRankings } from './services/api'


function App() {
 
  // Create state for players (starts as empty array)
    const [players, setPlayers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    
    
    // useEffect runs when component loads
    useEffect(() => {

      async function getRankings() {

        try {
          const response = await fetchRankings();
          setPlayers(response.rankings.slice(0,50))
        } catch (err) {
          setError(err)
        } finally {
          setLoading(false)
        }
      }
          getRankings()
    }, [])  // empty array means "run once when component mounts"

  return (
    
      <div>
        <h1>Tennis Rankings</h1>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {!loading && !error && <PlayerTable players={players} />}
      </div>
     
  )
}

export default App
