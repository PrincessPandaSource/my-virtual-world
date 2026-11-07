import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import QuadrantSelect from '../components/quadrant-select';

export default function Land() {
    let { world_id, land_id } = useParams();

    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');

    const [landName, setLandName] = useState('');
    const [landQuadrant, setLandQuadrant] = useState('');
    const [landType, setLandType] = useState('');
    const [countries, setCountries] = useState({
        "northwest": [],
        "northeast": [],
        "southwest": [],
        "southeast": []
    });

    const [editLandName, setEditLandName] = useState('');
    const [editLandQuadrant, setEditLandQuadrant] = useState('');
    const [editLandType, setEditLandType] = useState('');

    const editLandModalRef = useRef(null);

    function obtainLand() {
        fetch(`/api/land/${land_id}`)
        .then(response => response.json())
        .then(json => {
            setLandName(json.name);
            setLandQuadrant(json.quadrant);
            setLandType(json.land_type);
            setEditLandName(json.name);
            setEditLandQuadrant(json.quadrant.toLowerCase());
            setEditLandType(json.land_type);
        });
    }

    function obtainWorldInfo() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            setWorldName(json.name);
            setWorldEmoji(json.emoji_icon);
        });
    }

    useEffect(() => {
        obtainLand();
        obtainWorldInfo();
    }, []);

    function editLand(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        editLandModalRef.current.close();

        fetch(`/api/land/${land_id}/edit`, {
            method: 'POST',
            body: formData
        })
        .then(response => obtainLand());
    }

    function deleteThisLand() {
        if (!confirm("Do you really want to delete this land? This CANNOT be undone.")) {
            return;
        }

        fetch(`/api/land/${land_id}/delete`, {
            method: 'POST'
        })
        .then(response => window.open(`/world/${world_id}`,"_self"));
    }

    return (
        <>  
            <p><a href={`/world/${world_id}`}>{worldEmoji} {worldName}</a></p>
            <h1>{landName}</h1>
            <p>{landType} in the {landQuadrant.toLowerCase()} of {worldName}</p>

            <button command="show-modal" commandfor="edit-land-modal">Edit land</button> <button onClick={deleteThisLand}>Delete land</button>

            <div className="quadrant-area">
                <div className="quadrant world-quadrant" id="nw-quadrant">
                    {countries["northwest"].map((country) => (
                        <div key={country.country_id} className="land-entry">
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="ne-quadrant">
                    {countries["northeast"].map((country) => (
                        <div key={country.country_id} className="land-entry">
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="sw-quadrant">
                    {countries["southwest"].map((country) => (
                        <div key={country.country_id} className="land-entry">
                        </div>
                    ))}
                </div>

                <div className="quadrant world-quadrant" id="se-quadrant">
                    {countries["southeast"].map((country) => (
                        <div key={country.country_id} className="land-entry">
                        </div>
                    ))}
                </div>
            </div>

            <dialog id="edit-land-modal" ref={editLandModalRef}>
                <form method="post" onSubmit={editLand}>
                    <div>
                        <label for="land-name">Land name: </label>
                        <input type="text" name="land-name" id="land-name" value={editLandName} onInput={e => setEditLandName(e.target.value)} required />
                    </div>
                    <QuadrantSelect selected={editLandQuadrant} onInput={e => setEditLandQuadrant(e.target.value)}/>
                    <div>
                        <label for="land-type">Type: </label>
                        <select name="land-type" id="land-type" defaultValue={editLandType} onInput={e => setEditLandType(e.target.value)}>
                            <option value="Continent">Continent</option>
                            <option value="Island">Island</option>
                        </select>
                    </div>
                    <div>
                        <input type="submit" value="Save land" />
                    </div>
                </form>

                <button commandfor="edit-land-modal" command="close">Close</button>
            </dialog>
        </>
    )
}