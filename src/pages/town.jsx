import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import QuadrantSelect from '../components/quadrant-select';
import BiomeSelect from '../components/biome-select';
import PronounsSelect from '../components/pronouns-select';
import SpeciesSelect from '../components/species-select';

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
    const [inhabitants, setInhabitants] = useState([]);

    const [editTownName, setEditTownName] = useState('');
    const [editTownQuadrant, setEditTownQuadrant] = useState('');
    const [editTownBiome, setEditTownBiome] = useState('');

    const addInhabitantModalRef = useRef(null);
    const editTownModalRef = useRef(null);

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

    function loadInhabitants() {
        fetch(`/api/town/${town_id}/inhabitants`)
        .then(response => response.json())
        .then(json => setInhabitants(json));
    }

    useEffect(() => {
        obtainTown();
        obtainWorldInfo();
        obtainLandInfo();
        obtainCountryInfo();
        loadInhabitants();
    }, []);

    function addInhabitant(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        addInhabitantModalRef.current.close();

        fetch(`/api/town/${town_id}/inhabitants/add`, {
            method: 'POST',
            body: formData
        })
        .then(response => loadInhabitants());
    }

    function editTown(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        editTownModalRef.current.close();

        fetch(`/api/town/${town_id}/edit`, {
            method: 'POST',
            body: formData
        })
        .then(response => obtainTown());
    }

    function deleteThisTown() {
        if (!confirm("Do you really want to delete this town? This CANNOT be undone. This will ALSO include its inhabitants!")) {
            return;
        }

        fetch(`/api/town/${town_id}/delete`, {
            method: 'POST'
        })
        .then(response => window.open(`/world/${world_id}/land/${land_id}/country/${country_id}`,"_self"));
    }

    return (
        <>  
            <p><a href={`/world/${world_id}`}>{worldEmoji} {worldName}</a> &gt; <a href={`/world/${world_id}/land/${land_id}`}>{landName}</a> &gt; <a href={`/world/${world_id}/land/${land_id}/country/${country_id}`}>{countryEmoji} {countryName}</a></p>
            <h1>{townName}</h1>
            <p>{townBiome} town in the {townQuadrant.toLowerCase()} of {countryName}</p>

            <button command="show-modal" commandfor="add-inhabitant-modal">Add new inhabitant</button> <button command="show-modal" commandfor="edit-town-modal">Edit town</button> <button onClick={deleteThisTown}>Delete town</button>

            <div className="inhabitant-list">
                {inhabitants.map((inhabitant) => (
                    <a key={inhabitant.inhabitant_id} className="world-list-link" href={`/world/${world_id}/inhabitant/${inhabitant.inhabitant_id}`}>
                        <div className="inhabitant-list-entry">
                            <img src={inhabitant.avatar_url} height={75} width={75} className="inhabitant-avatar"/>
                            <p><b>{inhabitant.name}</b></p>
                            <p>{inhabitant.age} years</p>
                            <p>{inhabitant.pronouns}</p>
                            <p>{inhabitant.species}</p>
                        </div>
                    </a>
                ))}
            </div>

            <dialog id="add-inhabitant-modal" ref={addInhabitantModalRef}>
                <form method="post" onSubmit={addInhabitant}>
                    <div>
                        <label for="inhabitant-name">Inhabitant name: </label>
                        <input type="text" name="inhabitant-name" id="inhabitant-name" required />
                    </div>
                    <div>
                        <label for="avatar-url">Avatar URL: </label>
                        <input type="text" name="avatar-url" id="avatar-url" defaultValue="https://upload.wikimedia.org/wikipedia/commons/7/70/Example.png" required />
                    </div>
                    <div>
                        <label for="age">Age: </label>
                        <input type="number" name="age" id="age" required />
                    </div>
                    <PronounsSelect/>
                    <SpeciesSelect/>
                    <div>
                        <input type="submit" value="Add inhabitant" />
                    </div>
                </form>

                <button commandfor="add-inhabitant-modal" command="close">Close</button>
            </dialog>

            <dialog id="edit-town-modal" ref={editTownModalRef}>
                <form method="post" onSubmit={editTown}>
                    <div>
                        <label for="town-name">Country name: </label>
                        <input type="text" name="town-name" id="town-name" value={editTownName} onInput={e => setEditTownName(e.target.value)} required />
                    </div>
                    <QuadrantSelect selected={editTownQuadrant} onInput={e => setEditTownQuadrant(e.target.value)}/>
                    <BiomeSelect selected={editTownBiome} onInput={e => setEditTownBiome(e.target.value)}/>
                    <div>
                        <input type="submit" value="Save town" />
                    </div>
                </form>

                <button commandfor="edit-town-modal" command="close">Close</button>
            </dialog>
        </>
    )
}