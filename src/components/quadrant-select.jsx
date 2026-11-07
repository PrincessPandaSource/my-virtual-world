export default function QuadrantSelect({selected, onInput}) {
  return (
    <div>
        <label for="quadrant">Quadrant: </label>
        <select name="quadrant" id="quadrant" defaultValue={selected} onInput={onInput}>
            <option value="northwest">Northwest</option>
            <option value="northeast">Northeast</option>
            <option value="southwest">Southwest</option>
            <option value="southeast">Southeast</option>
        </select>
    </div>
  );
}