import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import QuadrantSelect from '../components/quadrant-select';
import BiomeSelect from '../components/biome-select';

export default function Country() {
    let { world_id, land_id, country_id } = useParams();

    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');

    const [landName, setLandName] = useState('');

    const [countryName, setCountryName] = useState('');
    const [countryQuadrant, setCountryQuadrant] = useState('');
    const [countryEmoji, setCountryEmoji] = useState('');
    const [towns, setTowns] = useState({
        "northwest": [],
        "northeast": [],
        "southwest": [],
        "southeast": []
    });

    const [editCountryName, setEditCountryName] = useState('');
    const [editCountryQuadrant, setEditCountryQuadrant] = useState('');
    const [editCountryEmoji, setEditCountryEmoji] = useState('');

    const addTownModalRef = useRef(null);
    const editCountryModalRef = useRef(null);

    function obtainCountry() {
        fetch(`/api/country/${country_id}`)
        .then(response => response.json())
        .then(json => {
            setCountryName(json.name);
            setCountryQuadrant(json.quadrant);
            setCountryEmoji(json.emoji_icon);
            setEditCountryName(json.name);
            setEditCountryQuadrant(json.quadrant.toLowerCase());
            setEditCountryEmoji(json.emoji_icon);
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

    function obtainLandInfo() {
        fetch(`/api/land/${land_id}`)
        .then(response => response.json())
        .then(json => {
            setLandName(json.name);
        });
    }

    function loadTowns() {
        fetch(`/api/country/${country_id}/towns`)
        .then(response => response.json())
        .then(json => {
            let towns_dict = {
                "northwest": [],
                "northeast": [],
                "southwest": [],
                "southeast": []
            };
            json.forEach((el) => towns_dict[el.quadrant].push(el));
            setTowns(towns_dict);
        });
    }

    useEffect(() => {
        obtainCountry();
        obtainWorldInfo();
        obtainLandInfo();
        loadTowns();
    }, []);

    function addTown(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        addTownModalRef.current.close();

        fetch(`/api/country/${country_id}/towns/add`, {
            method: 'POST',
            body: formData
        })
        .then(response => loadTowns());
    }

    function editCountry(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        editCountryModalRef.current.close();

        fetch(`/api/country/${country_id}/edit`, {
            method: 'POST',
            body: formData
        })
        .then(response => obtainCountry());
    }

    function deleteThisCountry() {
        if (!confirm("Do you really want to delete this country? This CANNOT be undone.")) {
            return;
        }

        fetch(`/api/country/${country_id}/delete`, {
            method: 'POST'
        })
        .then(response => window.open(`/world/${world_id}/land/${land_id}`,"_self"));
    }

    return (
        <>  
            <p><a href={`/world/${world_id}`}>{worldEmoji} {worldName}</a> &gt; <a href={`/world/${world_id}/land/${land_id}`}>{landName}</a></p>
            <h1>{countryEmoji} {countryName}</h1>
            <p>Country in the {countryQuadrant.toLowerCase()} of {landName}</p>

            <button command="show-modal" commandfor="add-town-modal">Add new town</button> <button command="show-modal" commandfor="edit-country-modal">Edit country</button> <button onClick={deleteThisCountry}>Delete country</button>

            <div className="quadrant-area">
                <div className="quadrant country-quadrant" id="nw-quadrant">
                    {towns["northwest"].map((town) => (
                        <a key={town.town_id} className="country-entry-link" href={`${country_id}/town/${town.town_id}`}>
                            <div key={town.town_id} className="quadrant-entry town-entry">
                                <p><b>{town.name}</b></p>
                                <p>{town.biome}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant country-quadrant" id="ne-quadrant">
                    {towns["northeast"].map((town) => (
                        <a key={town.town_id} className="country-entry-link" href={`${country_id}/town/${town.town_id}`}>
                            <div key={town.town_id} className="quadrant-entry town-entry">
                                <p><b>{town.name}</b></p>
                                <p>{town.biome}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant country-quadrant" id="sw-quadrant">
                    {towns["southwest"].map((town) => (
                        <a key={town.town_id} className="country-entry-link" href={`${country_id}/town/${town.town_id}`}>
                            <div key={town.town_id} className="quadrant-entry town-entry">
                                <p><b>{town.name}</b></p>
                                <p>{town.biome}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant country-quadrant" id="se-quadrant">
                    {towns["southeast"].map((town) => (
                        <a key={town.town_id} className="country-entry-link" href={`${country_id}/town/${town.town_id}`}>
                            <div key={town.town_id} className="quadrant-entry town-entry">
                                <p><b>{town.name}</b></p>
                                <p>{town.biome}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <dialog id="add-town-modal" ref={addTownModalRef}>
                <form method="post" onSubmit={addTown}>
                    <div>
                        <label for="town-name">Town name: </label>
                        <input type="text" name="town-name" id="town-name" required />
                    </div>
                    <QuadrantSelect/>
                    <BiomeSelect/>
                    <div>
                        <input type="submit" value="Add town" />
                    </div>
                </form>

                <button commandfor="add-country-modal" command="close">Close</button>
            </dialog>

            <dialog id="edit-country-modal" ref={editCountryModalRef}>
                <form method="post" onSubmit={editCountry}>
                    <div>
                        <label for="country-name">Country name: </label>
                        <input type="text" name="country-name" id="country-name" value={editCountryName} onInput={e => setEditCountryName(e.target.value)} required />
                    </div>
                    <QuadrantSelect selected={editCountryQuadrant} onInput={e => setEditCountryQuadrant(e.target.value)}/>
                    <div>
                        <label for="emoji-input">Emoji icon: </label>
                        <input type="text" name="emoji-input" id="emoji-input"  value={editCountryEmoji} onInput={e => setEditCountryEmoji(e.target.value)} required />
                    </div>
                    <div>
                        <input type="submit" value="Save country" />
                    </div>
                </form>

                <button commandfor="edit-country-modal" command="close">Close</button>
            </dialog>
        </>
    )
}