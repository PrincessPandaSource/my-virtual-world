import { useState, useEffect } from 'react'
import { useParams } from "react-router";

export default function Main() {
    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');
    let { world_id } = useParams();

    function obtainWorld() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            console.log(json)
            setWorldName(json.name);
            setWorldEmoji(json.emoji_icon);
        });
    }

    useEffect(() => {
        obtainWorld();
    }, []);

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

            <button>Add new land</button> <button onClick={deleteThisWorld}>Delete</button>

            <div className="quadrant-area">
                <div className="quadrant world-quadrant" id="nw-quadrant">
                    <div className="land-entry">
                        <p><b>North America</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="ne-quadrant">
                    <div className="land-entry">
                        <p><b>Europe</b></p>
                        <p>Continent</p>
                    </div>

                    <div className="land-entry">
                        <p><b>Asia</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="sw-quadrant">
                    <div className="land-entry">
                        <p><b>South America</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="se-quadrant">
                    <div className="land-entry">
                        <p><b>Africa</b></p>
                        <p>Continent</p>
                    </div>

                    <div className="land-entry">
                        <p><b>Australia</b></p>
                        <p>Continent</p>
                    </div>
                </div>
            </div>
        </>
    )
}