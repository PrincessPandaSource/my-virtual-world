export default function SpeciesSelect({selected, onInput}) {
  return (
    <div>
        <label for="species">Species: </label>
        <select name="species" id="species" value={selected} onInput={onInput}>
            <option value="Human">👱 Human</option>
            <option value="Anthro">😺 Anthro</option>
            <option value="Non-anthro animal">🐈 Non-anthro animal</option>
            <option value="Creature">👹 Creature</option>
            <option value="Object">🥄 Other</option>
        </select>
    </div>
  );
}