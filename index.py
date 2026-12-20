from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import webbrowser
root=Path(__file__).resolve().parent/'site'
with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root))) as server:
    address='http://127.0.0.1:'+str(server.server_port)
    print('AlgoLab:',address,flush=True)
    webbrowser.open(address)
    server.serve_forever()

