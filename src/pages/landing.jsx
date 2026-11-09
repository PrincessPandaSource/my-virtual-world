import { useState, useEffect, useRef } from 'react'

export default function Landing() {
    /*useEffect(() => {
        fetch('/api/hello-world')
        .then(response => response.text())
        .then(data => console.log(data));
    }, []);
    This was for testing, okay?????*/

    const [worlds, setWorlds] = useState([]);
    const modalRef = useRef(null);

    function loadWorlds() {
        fetch('/api/worlds')
        .then(response => response.json())
        .then(json => setWorlds(json));
    }

    useEffect(() => {
        loadWorlds();
    }, []);

    function addWorld(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        modalRef.current.close();

        fetch('/api/worlds/add', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            loadWorlds();
        });
    }

    return (
        <>
            <h1>My Virtual World</h1>
            <p>Create your virtual world with its own inhabitants. Start by creating lands, either continents or islands, and then populate with countries, towns, and inhabitants. It's your own sandbox!</p>

            <h2>Select a world</h2>
            <button command="show-modal" commandfor="create-world-modal">Create new world</button>
            <div className="world-list">
                {worlds.map((world) => (
                    <a key={world.world_id} className="world-list-link" href={`/world/${world.world_id}`}>
                        <div className="world-list-entry">
                            <p><b>{world.emoji_icon} {world.name}</b></p>
                            <p>{world.owner}</p>
                            <p>{world.land_num} land{(world.land_num != 1) ? "s" : ""}</p>
                        </div>
                    </a>
                ))}
            </div>

            <dialog id="create-world-modal" ref={modalRef}>
                <form method="post" onSubmit={addWorld}>
                    <div>
                        <label for="world-name">World name: </label>
                        <input type="text" name="world-name" id="world-name" required />
                    </div>
                    <div>
                        <label for="owner-name">Your name: </label>
                        <input type="text" name="owner-name" id="owner-name" required />
                    </div>
                    <div>
                        <label for="emoji-input">Emoji icon: </label>
                        <input type="text" name="emoji-input" id="emoji-input" required />
                    </div>
                    <div>
                        <input type="submit" value="Create world" />
                    </div>
                </form>

                <button commandfor="create-world-modal" command="close">Close</button>
            </dialog>
        </>
    )
}