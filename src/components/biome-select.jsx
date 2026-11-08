export default function BiomeSelect({selected, onInput}) {
  return (
    <div>
        <label for="biome">Biome: </label>
        <select name="biome" id="biome" value={selected} onInput={onInput}>
            <option value="Deciduous forest">🌳 Deciduous forest</option>
            <option value="Coniferous forest">🌲 Coniferous forest</option>
            <option value="Rainforest">🌴 Rainforest</option>
            <option value="Grassland">🍃 Grassland</option>
            <option value="Desert">🌵 Desert</option>
            <option value="Tundra">❄️ Tundra</option>
            <option value="Mountains">⛰️ Mountains</option> 
            <option value="Coastal">🏖️ Coastal</option>
            <option value="Wetland">🏞️ Wetland</option>
        </select>
    </div>
  );
}