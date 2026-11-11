import { useState, useEffect } from 'react'
import { useParams } from "react-router";

export default function Statistics() {
    let { world_id } = useParams();

    const [worldName, setWorldName] = useState('');
    const [worldEmoji, setWorldEmoji] = useState('');

    const [landNum, setLandNum] = useState(0);
    const [countryNum, setCountryNum] = useState(0);
    const [townNum, setTownNum] = useState(0);
    const [inhabitantNum, setInhabitantNum] = useState(0);
    const [continentNum, setContinentNum] = useState(0);
    const [islandNum, setIslandNum] = useState(0);
    const [townsByBiome, setTownsByBiome] = useState([]);
    const [inhabitantsByPronouns, setInhabitantsByPronouns] = useState([]);
    const [inhabitantsBySpecies, setInhabitantsBySpecies] = useState([]);
    const [landDirect, setLandDirect] = useState([]);
    const [inhabitantList, setInhabitantList] = useState([]);

    function obtainWorld() {
        fetch(`/api/world/${world_id}`)
        .then(response => response.json())
        .then(json => {
            setWorldName(json.name);
            setWorldEmoji(json.emoji_icon);
        });
    }

    function obtainWorldStats() {
        fetch(`/api/world/${world_id}/stats`)
        .then(response => response.json())
        .then(json => {
            setLandNum(json.land_num);
            setCountryNum(json.country_num);
            setTownNum(json.town_num);
            setInhabitantNum(json.inhabitant_num);
            setContinentNum(json.continent_num);
            setIslandNum(json.island_num);
            setTownsByBiome(json.towns_by_biome);
            setInhabitantsByPronouns(json.inhabitants_by_pronouns);
            setInhabitantsBySpecies(json.inhabitants_by_species);
            setLandDirect(json.land_direct);
            setInhabitantList(json.inhabitant_list);
        });
    }

    useEffect(() => {
        obtainWorld();
        obtainWorldStats();
    }, []);

    return (
        <>
            <h1>{worldEmoji} {worldName}</h1>

            <p><a href={`/world/${world_id}`}>&lt; Back</a></p>

            <h2>Stats</h2>

            <div className="stats-container">
                <div>
                    <ul>
                        <li>
                            <b>Lands</b>: {landNum}
                            <ul>
                                <li><b>Continents</b>: {continentNum}</li>
                                <li><b>Islands</b>: {islandNum}</li>
                            </ul>
                        </li>
                        <li><b>Countries</b>: {countryNum}</li>
                        <li>
                            <b>Towns</b>: {townNum}
                            <ul>
                                {townsByBiome.map(el =>
                                    <li><b>{el.biome}</b>: {el.count}</li>
                                )}
                            </ul>
                        </li>
                        <li>
                            <b>Inhabitants</b>: {inhabitantNum}
                                <ul>
                                    <li><b>By pronouns</b>:
                                        <ul>
                                        {inhabitantsByPronouns.map(el =>
                                            <li><b>{el.pronouns}</b>: {el.count}</li>
                                        )}
                                        </ul>
                                    </li>

                                    <li><b>By species</b>:
                                        <ul>
                                        {inhabitantsBySpecies.map(el =>
                                            <li><b>{el.species}</b>: {el.count}</li>
                                        )}
                                        </ul>
                                    </li>
                                </ul>
                        </li>
                    </ul>
                </div>
                
                <div>
                    <h3>Full area directory</h3>
                    <ul>
                        {landDirect.map(land => 
                            <li>
                                <a href={`/world/${world_id}/land/${land.id}`}>{land.name}</a>
                                <ul>
                                    {land.countries.map(country =>
                                        <li>
                                            <a href={`/world/${world_id}/land/${land.id}/country/${country.id}`}>{country.name}</a>
                                            <ul>
                                                {country.towns.map(town =>
                                                    <li>
                                                        <a href={`/world/${world_id}/land/${land.id}/country/${country.id}/town/${town.id}`}>{town.name}</a>
                                                    </li>
                                                )}
                                            </ul>
                                        </li>
                                    )}
                                </ul>
                            </li>
                        )}
                    </ul>
                </div>
                
                <div>
                    <h3>Full inhabitant list</h3>
                    <ul>
                        {inhabitantList.map(inhabitant => 
                            <li>
                                <a href={`/world/${world_id}/inhabitant/${inhabitant.id}`}>{inhabitant.name}</a><br/>
                                Currently in the town <a href={`/world/${world_id}/land/${inhabitant.town.land_id}/country/${inhabitant.town.country_id}/town/${inhabitant.town.id}`}>{inhabitant.town.name}</a>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </>
    )
}