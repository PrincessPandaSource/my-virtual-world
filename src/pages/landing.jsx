import { useState, useEffect } from 'react'

export default function Landing() {
    /*useEffect(() => {
        fetch('/api/hello-world')
        .then(response => response.text())
        .then(data => console.log(data));
    }, []);
    This was for testing, okay?????*/

    const [worlds, setWorlds] = useState([]);

    useEffect(() => {
        fetch('/api/worlds')
        .then(response => response.json())
        .then(json => setWorlds(json));
    }, [worlds]);

    function addWorld() {
        fetch('/api/worlds/add', {
            method: 'POST'
        })
    }

    return (
        <>
            <h1>My Virtual World</h1>
            <p>Create your virtual world with its own inhabitants. Start by creating lands, either continents or islands, and then populate with countries, towns, and inhabitants. It's your own sandbox!</p>

            <h2>Select a world</h2>
            <div className="world-list">
                {worlds.map((world) => (
                    <a key={world.id} className="world-list-link" href="/world">
                        <div className="world-list-entry">
                            <p><b>{world.emoji_icon} {world.name}</b></p>
                            <p>{world.owner}</p>
                        </div>
                    </a>
                ))}
            </div>

            <button onClick={addWorld}>Create new world</button>
        </>
    )
}