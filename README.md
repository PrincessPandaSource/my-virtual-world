# My Virtual World
A React, Flask, and SQLAlchemy project I made for the Information Systems class at college. It is a simple, web-based sandbox for creating worlds with its lands, countries, towns, and inhabitants, like a big, text-based dollhouse.

## How to run locally
Python, Node.js, and NPM are all required. Installation links: [Python](https://www.python.org/downloads/), [Node.js and NPM](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

First, download all the source code as a ZIP file and unzip it. Then, in the terminal, with the current directory set to the source code's, install all frontend dependencies with this command:
```
npm i
```

Then, go to the server director with the command `cd server` and install all backend dependencies with the following commands:
```
python -m venv venv
source venv/bin/activate (on Mac/Linux)
venv\Scripts\activate (on Windows)
pip install -r requirements.txt
```

To simultaneously launch the backend server and the website, within the root directory of the source code, run this command:
```
npm start
```

To run only the server, run `npm run server`. To run only the website, run `npm run dev`.

(If on Windows, to run the server, add `:windows` to the end of the command, as in `npm start:windows` or `npm run server:windows`).

## How to Dockerize
*(This has only been tested on Linux/Ubuntu.)*

Just run the following in the terminal:
```
docker compose up
```