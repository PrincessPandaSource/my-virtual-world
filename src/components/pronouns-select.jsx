export default function PronounsSelect({selected, onInput}) {
  return (
    <div>
        <label for="pronouns">Pronouns: </label>
        <select name="pronouns" id="pronouns" value={selected} onInput={onInput}>
            <option value="He/him">He/him</option>
            <option value="She/her">She/her</option>
            <option value="They/them">They/them</option>
            <option value="Any">Any</option>
            <option value="Other">Other</option>
        </select>
    </div>
  );
}