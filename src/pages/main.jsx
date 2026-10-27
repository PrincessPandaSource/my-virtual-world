export default function Main() {
    return (
        <>
            <h1>🌎 Earth</h1>

            <button>Add new land</button>

            <div className="quadrant-area">
                <div className="quadrant world-quadrant" id="nw-quadrant">
                    <div className="land-entry">
                        <p><b>North America</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="ne-quadrant">
                    <div className="land-entry">
                        <p><b>Europe</b></p>
                        <p>Continent</p>
                    </div>

                    <div className="land-entry">
                        <p><b>Asia</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="sw-quadrant">
                    <div className="land-entry">
                        <p><b>South America</b></p>
                        <p>Continent</p>
                    </div>
                </div>

                <div className="quadrant world-quadrant" id="se-quadrant">
                    <div className="land-entry">
                        <p><b>Africa</b></p>
                        <p>Continent</p>
                    </div>

                    <div className="land-entry">
                        <p><b>Australia</b></p>
                        <p>Continent</p>
                    </div>
                </div>
            </div>
        </>
    )
}