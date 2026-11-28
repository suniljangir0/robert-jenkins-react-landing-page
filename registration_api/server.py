import json, os, re, sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOST = '127.0.0.1'
PORT = int(os.getenv('PORT','8765'))
DATABASE = Path(os.getenv('REGISTRATION_DB',str(Path(__file__).with_name('registrations.sqlite3'))))
EMAIL_RE = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')

def initialize():
    with sqlite3.connect(DATABASE) as conn:
        conn.execute('CREATE TABLE IF NOT EXISTS registrations (id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT NOT NULL, email TEXT NOT NULL, organisation TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)')

def validate(payload):
    errors = {}
    name = payload.get('fullName','')
    email = payload.get('email','')
    org = payload.get('organisation','')
    if not isinstance(name,str) or not 2 <= len(name.strip()) <= 80: errors['fullName'] = 'Enter a name with 2 to 80 characters.'
    if not isinstance(email,str) or len(email) > 254 or not EMAIL_RE.fullmatch(email.strip()): errors['email'] = 'Enter a valid email.'
    if not isinstance(org,str) or len(org) > 100: errors['organisation'] = 'Organisation must be at most 100 characters.'
    if payload.get('consent') is not True: errors['consent'] = 'Consent is required.'
    return errors

class Handler(BaseHTTPRequestHandler):
    def send_json(self,status,obj):
        data=json.dumps(obj).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin','http://127.0.0.1:5173')
        self.send_header('Access-Control-Allow-Methods','POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers','Content-Type')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers();self.wfile.write(data)
    def do_OPTIONS(self): self.send_json(204,{})
    def do_GET(self):
        if self.path == '/health': return self.send_json(200,{'status':'ok'})
        self.send_json(404,{'error':'Not found'})
    def do_POST(self):
        if self.path != '/api/register': return self.send_json(404,{'error':'Not found'})
        try:
            n=int(self.headers.get('Content-Length','0'))
            if n <= 0 or n > 8192: return self.send_json(413,{'error':'Invalid request size'})
            payload=json.loads(self.rfile.read(n))
            if not isinstance(payload,dict): return self.send_json(400,{'error':'JSON object required'})
        except (ValueError,UnicodeDecodeError,json.JSONDecodeError): return self.send_json(400,{'error':'Malformed JSON'})
        errors=validate(payload)
        if errors: return self.send_json(422,{'error':'Validation failed','fields':errors})
        with sqlite3.connect(DATABASE) as conn:
            cur=conn.execute('INSERT INTO registrations(full_name,email,organisation) VALUES(?,?,?)',(payload['fullName'].strip(),payload['email'].strip(),payload.get('organisation','').strip()))
        return self.send_json(201,{'registrationId':f'RG-{cur.lastrowid:05d}','message':'Thanks — your registration has been received.'})

if __name__=='__main__':
    initialize()
    print(f'Registration API listening on http://{HOST}:{PORT}',flush=True)
    ThreadingHTTPServer((HOST,PORT),Handler).serve_forever()
