import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import QuadrantSelect from '../components/quadrant-select';

export default function Main() {
    let { world_id } = useParams();

    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');
    const [lands, setLands] = useState({
        "northwest": [],
        "northeast": [],
        "southwest": [],
        "southeast": []
    });

    const [editWorldName, setEditWorldName] = useState('');
    const [editWorldOwner, setEditWorldOwner] = useState('');
    const [editWorldEmoji, setEditWorldEmoji] = useState('');

    const addLandModalRef = useRef(null);
    const editWorldModalRef = useRef(null);

    function obtainWorld() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            setWorldName(json.name);
            setWorldEmoji(json.emoji_icon);
            setEditWorldName(json.name);
            setEditWorldOwner(json.owner);
            setEditWorldEmoji(json.emoji_icon);
        });
    }

    function loadLands() {
        fetch(`/api/world/${world_id}/lands`)
        .then(response => response.json())
        .then(json => {
            let lands_dict = {
                "northwest": [],
                "northeast": [],
                "southwest": [],
                "southeast": []
            };
            json.forEach((el) => lands_dict[el.quadrant].push(el));
            setLands(lands_dict);
        });
    }

    useEffect(() => {
        obtainWorld();
        loadLands();
    }, []);

    function addLand(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        addLandModalRef.current.close();

        fetch(`/api/world/${world_id}/lands/add`, {
            method: 'POST',
            body: formData
        })
        .then(response => loadLands());
    }

    function editWorld(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        editWorldModalRef.current.close();

        fetch(`/api/world/${world_id}/edit`, {
            method: 'POST',
            body: formData
        })
        .then(response => obtainWorld());
    }

    function deleteThisWorld() {
        if (!confirm("Do you really want to delete this world? This CANNOT be undone.")) {
            return;
        }

        fetch(`/api/world/${world_id}/delete`, {
            method: 'POST'
        })
        .then(response => window.open("/","_self"));
    }

    return (
        <>
            <h1>{worldEmoji} {worldName}</h1>

            <button command="show-modal" commandfor="add-land-modal">Add new land</button> <button command="show-modal" commandfor="edit-world-modal">Edit world</button> <button onClick={deleteThisWorld}>Delete world</button> <a href={`${world_id}/stats`}>Stats</a>

            <div className="quadrant-area">
                <div className="quadrant world-quadrant" id="nw-quadrant">
                    {lands["northwest"].map((land) => (
                        <a key={land.land_id} className="land-entry-link" href={`${world_id}/land/${land.land_id}`}>
                            <div className="quadrant-entry land-entry">
                                <p><b>{land.name}</b></p>
                                <p>{land.land_type}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="ne-quadrant">
                    {lands["northeast"].map((land) => (
                        <a key={land.land_id} className="land-entry-link" href={`${world_id}/land/${land.land_id}`}>
                            <div className="quadrant-entry land-entry">
                                <p><b>{land.name}</b></p>
                                <p>{land.land_type}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="sw-quadrant">
                    {lands["southwest"].map((land) => (
                        <a key={land.land_id} className="land-entry-link" href={`${world_id}/land/${land.land_id}`}>
                            <div className="quadrant-entry land-entry">
                                <p><b>{land.name}</b></p>
                                <p>{land.land_type}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="se-quadrant">
                    {lands["southeast"].map((land) => (
                        <a key={land.land_id} className="land-entry-link" href={`${world_id}/land/${land.land_id}`}>
                            <div className="quadrant-entry land-entry">
                                <p><b>{land.name}</b></p>
                                <p>{land.land_type}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <dialog id="add-land-modal" ref={addLandModalRef}>
                <form method="post" onSubmit={addLand}>
                    <div>
                        <label for="land-name">Land name: </label>
                        <input type="text" name="land-name" id="land-name" required />
                    </div>
                    <QuadrantSelect/>
                    <div>
                        <label for="land-type">Type:</label>
                        <select name="land-type" id="land-type">
                            <option value="Continent">Continent</option>
                            <option value="Island">Island</option>
                        </select>
                    </div>
                    <div>
                        <input type="submit" value="Add land" />
                    </div>
                </form>

                <button commandfor="add-land-modal" command="close">Close</button>
            </dialog>

            <dialog id="edit-world-modal" ref={editWorldModalRef}>
                <form method="post" onSubmit={editWorld}>
                    <div>
                        <label for="world-name">World name: </label>
                        <input type="text" name="world-name" id="world-name" value={editWorldName} onInput={e => setEditWorldName(e.target.value)} required />
                    </div>
                    <div>
                        <label for="owner-name">Owner's name: </label>
                        <input type="text" name="owner-name" id="owner-name" value={editWorldOwner} onInput={e => setEditWorldOwner(e.target.value)} required />
                    </div>
                    <div>
                        <label for="emoji-input">Emoji icon: </label>
                        <input type="text" name="emoji-input" id="emoji-input"  value={editWorldEmoji} onInput={e => setEditWorldEmoji(e.target.value)} required />
                    </div>
                    <div>
                        <input type="submit" value="Save world" />
                    </div>
                </form>

                <button commandfor="edit-world-modal" command="close">Close</button>
            </dialog>
        </>
    )
}