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

    const addCountryModalRef = useRef(null);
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

    function loadCountries() {
        fetch(`/api/land/${land_id}/countries`)
        .then(response => response.json())
        .then(json => {
            let countries_dict = {
                "northwest": [],
                "northeast": [],
                "southwest": [],
                "southeast": []
            };
            json.forEach((el) => countries_dict[el.quadrant].push(el));
            setCountries(countries_dict);
        });
    }

    useEffect(() => {
        obtainLand();
        obtainWorldInfo();
        loadCountries();
    }, []);

    function addCountry(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        addCountryModalRef.current.close();

        fetch(`/api/land/${land_id}/countries/add`, {
            method: 'POST',
            body: formData
        })
        .then(response => loadCountries());
    }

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

            <button command="show-modal" commandfor="add-country-modal">Add new country</button> <button command="show-modal" commandfor="edit-land-modal">Edit land</button> <button onClick={deleteThisLand}>Delete land</button>

            <div className="quadrant-area">
                <div className="quadrant land-quadrant" id="nw-quadrant">
                    {countries["northwest"].map((country) => (
                        <a key={country.country_id} className="country-entry-link" href={`${land_id}/country/${country.country_id}`}>
                            <div key={country.country_id} className="quadrant-entry country-entry">
                                <p><b>{country.emoji_icon} {country.name}</b></p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant land-quadrant" id="ne-quadrant">
                    {countries["northeast"].map((country) => (
                        <a key={country.country_id} className="country-entry-link" href={`${land_id}/country/${country.country_id}`}>
                            <div key={country.country_id} className="quadrant-entry country-entry">
                                <p><b>{country.emoji_icon} {country.name}</b></p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant land-quadrant" id="sw-quadrant">
                    {countries["southwest"].map((country) => (
                        <a key={country.country_id} className="country-entry-link" href={`${land_id}/country/${country.country_id}`}>
                            <div key={country.country_id} className="quadrant-entry country-entry">
                                <p><b>{country.emoji_icon} {country.name}</b></p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="quadrant land-quadrant" id="se-quadrant">
                    {countries["southeast"].map((country) => (
                        <a key={country.country_id} className="country-entry-link" href={`${land_id}/country/${country.country_id}`}>
                            <div key={country.country_id} className="quadrant-entry country-entry">
                                <p><b>{country.emoji_icon} {country.name}</b></p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <dialog id="add-country-modal" ref={addCountryModalRef}>
                <form method="post" onSubmit={addCountry}>
                    <div>
                        <label for="country-name">Country name: </label>
                        <input type="text" name="country-name" id="country-name" required />
                    </div>
                    <QuadrantSelect/>
                    <div>
                        <label for="emoji-input">Emoji icon: </label>
                        <input type="text" name="emoji-input" id="emoji-input" required />
                    </div>
                    <div>
                        <input type="submit" value="Add country" />
                    </div>
                </form>

                <button commandfor="add-country-modal" command="close">Close</button>
            </dialog>

            <dialog id="edit-land-modal" ref={editLandModalRef}>
                <form method="post" onSubmit={editLand}>
                    <div>
                        <label for="land-name">Land name: </label>
                        <input type="text" name="land-name" id="land-name" value={editLandName} onInput={e => setEditLandName(e.target.value)} required />
                    </div>
                    <QuadrantSelect selected={editLandQuadrant} onInput={e => setEditLandQuadrant(e.target.value)}/>
                    <div>
                        <label for="land-type">Type: </label>
                        <select name="land-type" id="land-type" value={editLandType} onInput={e => setEditLandType(e.target.value)}>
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