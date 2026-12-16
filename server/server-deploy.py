from flask import Flask, json, request
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Integer, String, ForeignKey, Index, func, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from dataclasses import dataclass
from flask_migrate import Migrate

class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model_class=Base)

@dataclass
class World(db.Model):
    __tablename__ = "worlds"

    world_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    owner: Mapped[str]
    emoji_icon: Mapped[str]

@dataclass
class Land(db.Model):
    __tablename__ = "lands"

    land_id: Mapped[int] = mapped_column(primary_key=True)
    world_id: Mapped[int] = mapped_column(ForeignKey("worlds.world_id"))
    name: Mapped[str]
    quadrant: Mapped[str]
    land_type: Mapped[str]

@dataclass
class Country(db.Model):
    __tablename__ = "countries"

    country_id: Mapped[int] = mapped_column(primary_key=True)
    land_id: Mapped[int] = mapped_column(ForeignKey("lands.land_id"))
    name: Mapped[str]
    quadrant: Mapped[str]
    emoji_icon: Mapped[str]

@dataclass
class Town(db.Model):
    __tablename__ = "towns"

    town_id: Mapped[int] = mapped_column(primary_key=True)
    country_id: Mapped[int] = mapped_column(ForeignKey("countries.country_id"))
    name: Mapped[str]
    quadrant: Mapped[str]
    biome: Mapped[str]

@dataclass
class Inhabitant(db.Model):
    __tablename__ = "inhabitants"

    inhabitant_id: Mapped[int] = mapped_column(primary_key=True)
    curr_town_id: Mapped[int] = mapped_column(ForeignKey("towns.town_id"))
    name: Mapped[str]
    avatar_url: Mapped[str] = mapped_column(server_default="https://upload.wikimedia.org/wikipedia/commons/7/70/Example.png")
    age: Mapped[int]
    pronouns: Mapped[str]
    species: Mapped[str]

# Indexes
Index("idx_land", Land.world_id, Land.land_id)
Index("idx_country", Country.land_id, Country.country_id)
Index("idx_town", Town.country_id, Town.town_id)
Index("idx_inhabitant", Inhabitant.curr_town_id, Inhabitant.inhabitant_id)

app = Flask(__name__, static_folder='../dist', static_url_path='/')
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///worlds.db"
db.init_app(app)

migrate = Migrate(app, db)

with app.app_context():
    db.create_all()

# Hello, world!
@app.route('/api/hello-world')
def hello_world():
    return "Hello, world!"

# World API
@app.route("/api/worlds")
def get_worlds():
    worlds = db.session.execute(db.select(World)).scalars().all()
    return json.jsonify(worlds)

@app.route("/api/worlds/add", methods=["POST"])
def add_world_api():
    new_world = World(
        name=request.form["world-name"],
        owner=request.form["owner-name"],
        emoji_icon=request.form["emoji-input"]
    )
    db.session.add(new_world)
    db.session.commit()

    return new_world.name

@app.route("/api/world/<int:id>")
def get_world(id):
    world = db.get_or_404(World, id)
    return json.jsonify(world)

@app.route("/api/world/<int:id>/edit", methods=["POST"])
def edit_world(id):
    world = db.get_or_404(World, id)
    world.name = request.form["world-name"]
    world.owner = request.form["owner-name"]
    world.emoji_icon = request.form["emoji-input"]
    db.session.commit()

    return world.name

@app.route("/api/world/<int:id>/delete", methods=["POST"])
def delete_world(id):
    world = db.get_or_404(World, id)

    # Delete lands
    worlds_lands = db.session.execute(db.select(Land).filter_by(world_id=id)).scalars().all()
    for land in worlds_lands:
        delete_land(land.land_id)

    # Delete world itself
    db.session.delete(world)
    db.session.commit()
    return world.name

@app.route("/api/world/<int:id>/towns")
def get_worlds_towns(id):
    country_list = db.session.execute(db.select(Country.country_id, Country.name).join(Land).filter(Land.world_id==id)).all()
    town_list = db.session.execute(db.select(Town.town_id, Town.name, Country.country_id).join(Country).join(Land).filter(Land.world_id==id)).all()

    town_list_final = [{"country_id": country[0], "country_name": country[1], "towns": [{"id": town[0], "name": town[1]} for town in town_list if town[2] == country[0]]} for country in country_list]

    return json.jsonify(town_list_final)

@app.route("/api/world/<int:id>/stats")
def get_world_stats(id):
    stats = {}

    # Broad stats
    stats["land_num"] = count_worlds_lands(id)
    # Gotta use single queries instead of looping through
    stats["country_num"] = db.session.execute(db.select(func.count("countries.country_id")).select_from(Country).join(Land).filter_by(world_id=id)).scalar_one()
    stats["town_num"] = db.session.execute(db.select(func.count("towns.town_id")).select_from(Town).join(Country).join(Land).filter_by(world_id=id)).scalar_one()
    stats["inhabitant_num"] = db.session.execute(db.select(func.count(Inhabitant.inhabitant_id)).select_from(Inhabitant).join(Town).join(Country).join(Land).filter_by(world_id=id)).scalar_one()

    # Area by type stats
    stats["continent_num"] = db.session.execute(db.select(func.count("lands.land_id")).select_from(Land).filter_by(world_id=id, land_type="Continent")).scalar_one()
    stats["island_num"] = db.session.execute(db.select(func.count("lands.land_id")).select_from(Land).filter_by(world_id=id, land_type="Island")).scalar_one()

    # Towns by biome
    count_towns = func.count(Town.town_id)
    towns_by_biome = db.session.execute(db.select(Town.biome, count_towns).select_from(Town).join(Country).join(Land).filter_by(world_id=id).group_by(Town.biome)).columns(Town.biome, count_towns).all()
    towns_by_biome = [{"biome": row[0], "count": row[1]} for row in towns_by_biome]
    stats["towns_by_biome"] = towns_by_biome

    # Inhabitants by pronouns
    count_inhabitants = func.count(Inhabitant.inhabitant_id)
    inhabitants_by_pronouns = db.session.execute(db.select(Inhabitant.pronouns, count_inhabitants).select_from(Inhabitant).join(Town).join(Country).join(Land).filter_by(world_id=id).group_by(Inhabitant.pronouns)).columns(Inhabitant.pronouns, count_inhabitants).all()
    inhabitants_by_pronouns = [{"pronouns": row[0], "count": row[1]} for row in inhabitants_by_pronouns]
    stats["inhabitants_by_pronouns"] = inhabitants_by_pronouns

    # Inhabitants by species
    inhabitants_by_species = db.session.execute(db.select(Inhabitant.species, count_inhabitants).select_from(Inhabitant).join(Town).join(Country).join(Land).filter_by(world_id=id).group_by(Inhabitant.species)).columns(Inhabitant.species, count_inhabitants).all()
    inhabitants_by_species = [{"species": row[0], "count": row[1]} for row in inhabitants_by_species]
    stats["inhabitants_by_species"] = inhabitants_by_species

    # Nested list (directory) of lands and their countries and towns
    land_list = []
    land_list_extract = db.session.execute(db.select(Land.land_id, Land.name).filter(Land.world_id==id)).all()
    country_list = db.session.execute(db.select(Country.country_id, Country.name, Land.land_id).join(Land).filter(Land.world_id==id)).all()
    town_list = db.session.execute(db.select(Town.town_id, Town.name, Country.country_id).join(Country).join(Land).filter(Land.world_id==id)).all()
    for idx, land in enumerate(land_list_extract):
        land_id = land[0]

        land_list.append({
            "id": land_id,
            "name": land[1],
            "countries": []
        })

        land_list[idx]["countries"] = [{"id": country[0], "name": country[1], "towns": [{"id": town[0], "name": town[1]} for town in town_list if town[2] == country[0]]} for country in country_list if country[2] == land_id]
    stats["land_direct"] = land_list

    # List of inhabitants
    inhabitant_list = db.session.execute(db.select(Inhabitant.inhabitant_id, Inhabitant.name, Inhabitant.curr_town_id, Town.name, Country.country_id, Land.land_id).select_from(Inhabitant).join(Town).join(Country).join(Land).filter(Land.world_id==id)).all()
    stats["inhabitant_list"] = [{"id": row[0], "name": row[1], "town": {"id": row[2], "name": row[3], "country_id": row[4], "land_id": row[5]} } for row in inhabitant_list]

    return json.jsonify(stats)

# Land API
@app.route("/api/world/<int:id>/lands")
def get_lands(id):
    lands = db.session.execute(db.select(Land).filter_by(world_id=id)).scalars().all()
    return json.jsonify(lands)

@app.route("/api/world/<int:id>/lands/count")
def count_worlds_lands(id):
    count = db.session.execute(db.select(func.count("lands.land_id")).select_from(Land).filter_by(world_id=id)).scalar_one()
    return str(count)

@app.route("/api/world/<int:id>/lands/add", methods=["POST"])
def add_land(id):
    new_land = Land(
        world_id=id,
        name=request.form["land-name"],
        quadrant=request.form["quadrant"],
        land_type=request.form["land-type"]
    )
    db.session.add(new_land)
    db.session.commit()

    return new_land.name

@app.route("/api/land/<int:id>")
def get_land(id):
    land = db.get_or_404(Land, id)
    return json.jsonify(land)

@app.route("/api/land/<int:id>/edit", methods=["POST"])
def edit_land(id):
    land = db.get_or_404(Land, id)
    land.name = request.form["land-name"]
    land.quadrant = request.form["quadrant"]
    land.land_type = request.form["land-type"]
    db.session.commit()

    return land.name

@app.route("/api/land/<int:id>/delete", methods=["POST"])
def delete_land(id):
    land = db.get_or_404(Land, id)

    # Delete countries
    lands_countries = db.session.execute(db.select(Country).filter_by(land_id=id)).scalars().all()
    for country in lands_countries:
        delete_country(country.country_id)

    # Delete land itself        
    db.session.delete(land)
    db.session.commit()
    return land.name

# Country API
@app.route("/api/land/<int:id>/countries")
def get_countries(id):
    countries = db.session.execute(db.select(Country).filter_by(land_id=id)).scalars().all()
    return json.jsonify(countries)

@app.route("/api/land/<int:id>/countries/add", methods=["POST"])
def add_country(id):
    new_country = Country(
        land_id=id,
        name=request.form["country-name"],
        quadrant=request.form["quadrant"],
        emoji_icon=request.form["emoji-input"]
    )
    db.session.add(new_country)
    db.session.commit()

    return new_country.name

@app.route("/api/country/<int:id>")
def get_country(id):
    country = db.get_or_404(Country, id)
    return json.jsonify(country)

@app.route("/api/country/<int:id>/edit", methods=["POST"])
def edit_country(id):
    country = db.get_or_404(Country, id)
    country.name = request.form["country-name"]
    country.quadrant = request.form["quadrant"]
    country.emoji_icon = request.form["emoji-input"]
    db.session.commit()

    return country.name

@app.route("/api/country/<int:id>/delete", methods=["POST"])
def delete_country(id):
    country = db.get_or_404(Country, id)

    # Delete towns
    countries_towns = db.session.execute(db.select(Town).filter_by(country_id=id)).scalars().all()
    for town in countries_towns:
        delete_town(town.town_id)

    # Delete country itself
    db.session.delete(country)
    db.session.commit()
    return country.name

# Town API
@app.route("/api/country/<int:id>/towns")
def get_towns(id):
    countries = db.session.execute(db.select(Town).filter_by(country_id=id)).scalars().all()
    return json.jsonify(countries)

@app.route("/api/country/<int:id>/towns/add", methods=["POST"])
def add_town(id):
    new_town = Town(
        country_id=id,
        name=request.form["town-name"],
        quadrant=request.form["quadrant"],
        biome=request.form["biome"]
    )
    db.session.add(new_town)
    db.session.commit()

    return new_town.name

@app.route("/api/town/<int:id>")
def get_town(id):
    town = db.get_or_404(Town, id)
    return json.jsonify(town)

@app.route("/api/town/<int:id>/all-areas")
def get_town_all_areas(id):
    info = {
        "name": "",
        "id": 0,
        "country_id": 0,
        "land_id": 0
    }

    town = db.get_or_404(Town, id)
    info["name"] = town.name
    info["id"] = town.town_id
    info["country_id"] = town.country_id
    info["land_id"] = db.get_or_404(Country, town.country_id).land_id

    return json.jsonify(info)

@app.route("/api/town/<int:id>/edit", methods=["POST"])
def edit_town(id):
    town = db.get_or_404(Town, id)
    town.name = request.form["town-name"]
    town.quadrant = request.form["quadrant"]
    town.biome = request.form["biome"]
    db.session.commit()

    return town.name

@app.route("/api/town/<int:id>/delete", methods=["POST"])
def delete_town(id):
    town = db.get_or_404(Town, id)

    # Delete countries
    towns_inhabitants = db.session.execute(db.select(Inhabitant).filter_by(curr_town_id=id)).scalars().all()
    for inhabitant in towns_inhabitants:
        delete_inhabitant(inhabitant.inhabitant_id)
    
    # Delete land itself
    db.session.delete(town)

    db.session.commit()
    return town.name

# Inhabitants API
@app.route("/api/town/<int:id>/inhabitants")
def get_towns_inhabitants(id):
    inhabitants = db.session.execute(db.select(Inhabitant).filter_by(curr_town_id=id)).scalars().all()
    return json.jsonify(inhabitants)

@app.route("/api/town/<int:id>/inhabitants/add", methods=["POST"])
def add_inhabitant(id):
    new_inhabitant = Inhabitant(
        curr_town_id=id,
        name=request.form["inhabitant-name"],
        avatar_url=request.form["avatar-url"],
        age=request.form["age"],
        pronouns=request.form["pronouns"],
        species=request.form["species"]
    )
    db.session.add(new_inhabitant)
    db.session.commit()

    return new_inhabitant.name

@app.route("/api/inhabitant/<int:id>")
def get_inhabitant(id):
    inhabitant = db.get_or_404(Inhabitant, id)
    return json.jsonify(inhabitant)

@app.route("/api/inhabitant/<int:id>/edit", methods=["POST"])
def edit_inhabitant(id):
    inhabitant = db.get_or_404(Inhabitant, id)
    inhabitant.name = request.form["inhabitant-name"]
    inhabitant.avatar_url = request.form["avatar-url"]
    inhabitant.age = request.form["age"]
    inhabitant.pronouns = request.form["pronouns"]
    inhabitant.species = request.form["species"]
    db.session.commit()

    return inhabitant.name

@app.route("/api/inhabitant/<int:id>/move/<int:town_id>", methods=["POST"])
def move_inhabitant(id, town_id):
    inhabitant = db.get_or_404(Inhabitant, id)
    inhabitant.curr_town_id = town_id
    db.session.commit()

    return inhabitant.name

@app.route("/api/inhabitant/<int:id>/delete", methods=["POST"])
def delete_inhabitant(id):
    inhabitant = db.get_or_404(Inhabitant, id)
    db.session.delete(inhabitant)
    db.session.commit()
    return inhabitant.name

@app.errorhandler(404)
def not_found(e):
    return app.send_static_file('index.html')