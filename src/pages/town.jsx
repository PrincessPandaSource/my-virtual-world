import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import QuadrantSelect from '../components/quadrant-select';

export default function Town() {
    let { world_id, land_id, country_id, town_id } = useParams();

    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');

    const [landName, setLandName] = useState('');

    const [countryName, setCountryName] = useState('');
    const [countryEmoji, setCountryEmoji] = useState('');

    const [townName, setTownName] = useState('');
    const [townQuadrant, setTownQuadrant] = useState('');
    const [townBiome, setTownBiome] = useState('');
    const [inhabitants, setInhabitants] = useState({
        "northwest": [],
        "northeast": [],
        "southwest": [],
        "southeast": []
    });

    const [editTownName, setEditTownName] = useState('');
    const [editTownQuadrant, setEditTownQuadrant] = useState('');
    const [editTownBiome, setEditTownBiome] = useState('');

    /*const addInhabitantModalRef = useRef(null);*/
    /*const editTownModalRef = useRef(null);*/

    function obtainTown() {
        fetch(`/api/town/${town_id}`)
        .then(response => response.json())
        .then(json => {
            setTownName(json.name);
            setTownQuadrant(json.quadrant);
            setTownBiome(json.biome);
            setEditTownName(json.name);
            setEditTownQuadrant(json.quadrant.toLowerCase());
            setEditTownBiome(json.biome);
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

    function obtainCountryInfo() {
        fetch(`/api/country/${country_id}`)
        .then(response => response.json())
        .then(json => {
            setCountryName(json.name);
            setCountryEmoji(json.emoji_icon);
        });
    }

    /*function loadTowns() {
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
    }*/

    useEffect(() => {
        obtainTown();
        obtainWorldInfo();
        obtainLandInfo();
        obtainCountryInfo();
        /*loadTowns();*/
    }, []);

    /*function addTown(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        addCountryModalRef.current.close();

        fetch(`/api/land/${land_id}/countries/add`, {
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
    }*/

    return (
        <>  
            <p><a href={`/world/${world_id}`}>{worldEmoji} {worldName}</a> &gt; <a href={`/world/${world_id}/land/${land_id}`}>{landName}</a> &gt; <a href={`/world/${world_id}/land/${land_id}/country/${country_id}`}>{countryEmoji} {countryName}</a></p>
            <h1>{townName}</h1>
            <p>{townBiome} town in the {townQuadrant.toLowerCase()} of {countryName}</p>

            {/*<button command="show-modal" commandfor="add-country-modal">Add new country</button> <button command="show-modal" commandfor="edit-country-modal">Edit country</button> <button onClick={deleteThisCountry}>Delete country</button>*/}

            <div className="quadrant-area">
                <div className="quadrant town-quadrant" id="nw-quadrant">
                    {inhabitants["northwest"].map((country) => (
                        <div key={country.country_id} className="quadrant-entry country-entry">
                            <p><b>{country.emoji_icon} {country.name}</b></p>
                        </div>
                    ))}
                </div>

                <div className="quadrant town-quadrant" id="ne-quadrant">
                    {inhabitants["northeast"].map((country) => (
                        <div key={country.country_id} className="quadrant-entry country-entry">
                            <p><b>{country.emoji_icon} {country.name}</b></p>
                        </div>
                    ))}
                </div>

                <div className="quadrant town-quadrant" id="sw-quadrant">
                    {inhabitants["southwest"].map((country) => (
                        <div key={country.country_id} className="quadrant-entry country-entry">
                            <p><b>{country.emoji_icon} {country.name}</b></p>
                        </div>
                    ))}
                </div>

                <div className="quadrant town-quadrant" id="se-quadrant">
                    {inhabitants["southeast"].map((country) => (
                        <div key={country.country_id} className="quadrant-entry country-entry">
                            <p><b>{country.emoji_icon} {country.name}</b></p>
                        </div>
                    ))}
                </div>
            </div>

            {/*<dialog id="add-country-modal" ref={addCountryModalRef}>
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
            </dialog>*/}
        </>
    )
}