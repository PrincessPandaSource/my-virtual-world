import { useState, useEffect } from 'react'
import { useParams } from "react-router";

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

    function obtainWorld() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            //console.log(json)
            setWorldName(json.name);
            setWorldEmoji(json.emoji_icon);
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

    function addLand() {
        fetch(`/api/world/${world_id}/lands/add`, {
            method: 'POST'
        })
        .then(response => loadLands());
    }

    function deleteThisWorld() {
        if (!confirm("Do you really want to delete this world? This CANNOT be undone.")) {
            return;
        }

        fetch(`/api/world/${world_id}/delete`)
        .then(response => window.open("/","_self"));
    }

    return (
        <>
            <h1>{worldEmoji} {worldName}</h1>

            <button onClick={addLand}>Add new land</button> <button onClick={deleteThisWorld}>Delete</button>

            <div className="quadrant-area">
                <div className="quadrant world-quadrant" id="nw-quadrant">
                    {lands["northwest"].map((land) => (
                        <div key={land.land_id} className="land-entry">
                            <p><b>{land.name}</b></p>
                            <p>{land.land_type}</p>
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="ne-quadrant">
                    {lands["northeast"].map((land) => (
                        <div key={land.land_id} className="land-entry">
                            <p><b>{land.name}</b></p>
                            <p>{land.land_type}</p>
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="sw-quadrant">
                    {lands["southwest"].map((land) => (
                        <div key={land.land_id} className="land-entry">
                            <p><b>{land.name}</b></p>
                            <p>{land.land_type}</p>
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="se-quadrant">
                    {lands["southeast"].map((land) => (
                        <div key={land.land_id} className="land-entry">
                            <p><b>{land.name}</b></p>
                            <p>{land.land_type}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}