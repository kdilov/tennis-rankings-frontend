function PlayerTable({ players }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Country</th>
                    <th>Points</th>
                </tr>
            </thead>
            <tbody>
                {players.map((player) => (
                    <tr key={player.team.id}>
                        <td>{player.ranking}</td>
                        <td>{player.rowName}</td>
                        <td>{player.team.country.name}</td>
                        <td>{player.points}</td>

                    </tr>
            
          ))}

            </tbody>
        </table>
    )
}

export default PlayerTable