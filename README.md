# Algo Lab

AlgoLab is an interactive algorithm textbook in Uzbek. It includes 109 lessons in 12 sections, with visual walkthroughs, Python exercises, and quizzes.

## Run locally

With Python 3 installed, run the following command from the repository root.

```sh
python AlgoLab.py
```

The launcher opens the book in your default browser. Keep the terminal open while using the app. Press Ctrl+C to stop the local server.

## Project files

- **site/index.html** contains the interface, lesson content, worked examples, and animation data.
- **site/python-worker.js** runs Python exercises in a browser worker.
- **AlgoLab.py** serves the site on the loopback interface.

The site includes [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) and its Python standard library for offline use. For static hosting, serve the contents of the **site** directory over HTTP or HTTPS.
