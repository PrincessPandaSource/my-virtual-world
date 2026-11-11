import { useState, useEffect, useRef } from 'react'
import { useParams } from "react-router";

import PronounsSelect from '../components/pronouns-select';
import SpeciesSelect from '../components/species-select';

export default function Inhabitant() {
    let { world_id, inhabitant_id } = useParams();

    const [worldName, setWorldName] = useState('');

    const [inhabitantName, setInhabitantName] = useState('');
    const [inhabitantAvatar, setInhabitantAvatar] = useState('');
    const [inhabitantAge, setInhabitantAge] = useState(0);
    const [inhabitantPronouns, setInhabitantPronouns] = useState('');
    const [inhabitantSpecies, setInhabitantSpecies] = useState('');

    const [editInhabitantName, setEditInhabitantName] = useState('');
    const [editInhabitantAvatar, setEditInhabitantAvatar] = useState('');
    const [editInhabitantAge, setEditInhabitantAge] = useState(0);
    const [editInhabitantPronouns, setEditInhabitantPronouns] = useState('');
    const [editInhabitantSpecies, setEditInhabitantSpecies] = useState('');

    const editInhabitantModalRef = useRef(null);

    function obtainInhabitant() {
        fetch(`/api/inhabitant/${inhabitant_id}`)
        .then(response => response.json())
        .then(json => {
            setInhabitantName(json.name);
            setInhabitantAvatar(json.avatar_url);
            setInhabitantAge(json.age);
            setInhabitantPronouns(json.pronouns);
            setInhabitantSpecies(json.species);

            setEditInhabitantName(json.name);
            setEditInhabitantAvatar(json.avatar_url);
            setEditInhabitantAge(json.age);
            setEditInhabitantPronouns(json.pronouns);
            setEditInhabitantSpecies(json.species);
        });
    }

    function obtainWorldInfo() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            setWorldName(json.name);
        });
    }

    useEffect(() => {
        obtainInhabitant();
        obtainWorldInfo();
    }, []);

    function editInhabitant(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        editInhabitantModalRef.current.close();

        fetch(`/api/inhabitant/${inhabitant_id}/edit`, {
            method: 'POST',
            body: formData
        })
        .then(response => obtainInhabitant());
    }

    function deleteThisInhabitant() {
        if (!confirm("Do you really want to delete this inhabitant? This CANNOT be undone.")) {
            return;
        }

        fetch(`/api/inhabitant/${inhabitant_id}/delete`, {
            method: 'POST'
        })
        .then(response => window.open(`/world/${world_id}`,"_self"));
    }

    return (
        <>  
            <h1>{inhabitantName}</h1>
            <p><a href={`/world/${world_id}`}>{worldName}</a> inhabitant</p>

            <img src={inhabitantAvatar} height={175} width={175} className="inhabitant-avatar"/>

            <p>{inhabitantAge} years</p>
            <p>{inhabitantPronouns}</p>
            <p>{inhabitantSpecies}</p>

            <button command="show-modal" commandfor="edit-inhabitant-modal">Edit inhabitant</button> <button onClick={deleteThisInhabitant}>Delete inhabitant</button>

            <dialog id="edit-inhabitant-modal" ref={editInhabitantModalRef}>
                <form method="post" onSubmit={editInhabitant}>
                    <div>
                        <label for="inhabitant-name">Inhabitant name: </label>
                        <input type="text" name="inhabitant-name" id="inhabitant-name" value={editInhabitantName} onInput={e => setEditInhabitantName(e.target.value)} required />
                    </div>
                    <div>
                        <label for="avatar-url">Avatar URL: </label>
                        <input type="text" name="avatar-url" id="avatar-url" value={editInhabitantAvatar} onInput={e => setEditInhabitantAvatar(e.target.value)} required />
                    </div>
                    <div>
                        <label for="age">Age: </label>
                        <input type="number" name="age" id="age" value={editInhabitantAge} onInput={e => setEditInhabitantAge(e.target.value)} required />
                    </div>
                    <PronounsSelect selected={editInhabitantPronouns} onInput={e => setEditInhabitantPronouns(e.target.value)}/>
                    <SpeciesSelect selected={editInhabitantSpecies} onInput={e => setEditInhabitantSpecies(e.target.value)}/>
                    <div>
                        <input type="submit" value="Save inhabitant" />
                    </div>
                </form>

                <button commandfor="edit-inhabitant-modal" command="close">Close</button>
            </dialog>
        </>
    )
}