import { useEffect } from 'react'

export default function Landing() {
    useEffect(() => {
        fetch('/api/hello-world')
        .then(response => response.text())
        .then(data => console.log(data));
    }, []);

    return (
        <>
            <h1>My Virtual World</h1>
            <p>Create your virtual world with its own inhabitants. Start by creating lands, either continents or islands, and then populate with countries, towns, and inhabitants. It's your own sandbox!</p>

            <h2>Select a world</h2>
            <div className="world-list">
                <a className="world-list-link" href="/world">
                    <div className="world-list-entry">
                        <p><b>🌎 Earth</b></p>
                        <p>God</p>
                    </div>
                </a>

                <a className="world-list-link" href="/world">
                    <div className="world-list-entry">
                        <p><b>🦔 Mobius</b></p>
                        <p>Sega</p>
                    </div>
                </a>
            </div>

            <button>Create new world</button>
        </>
    )
}