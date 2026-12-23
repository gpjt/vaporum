# Putting the site on the internet

How to run this site on a machine of your own, at a name of your own,
with Google sign-in so that you choose who may join in.

The general account is wwwad-core's `docs/DEPLOY.md`
(`node_modules/wwwad-core/docs/DEPLOY.md` after `npm install`, or
[on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/DEPLOY.md)):
what a deployed site is and what the web server in front of it must do.
This note is its steps with this site's names. It is written for the
template as it comes, called `courtyard`, at `courtyard.example.org`,
on port 8780. **Change those three to your own throughout**, here and
in the two files in `deploy/`.

Status, as of 18 December 2026.

- **Tried:** two sites made from this template, each under another
  name, added by the steps from "Installing" on to a machine that
  already ran sites of this kind; on Arch Linux, with a web server in
  front of nginx providing `https`. Both worked, sign-in included,
  from a desktop and from a phone. The second had pictures beside its
  page, served by nginx, and was the one for which the commands under
  "Is the machine already set up?" and the second way of step 3 were
  written and run, once each.
- **Not tried:** "Setting up the machine" on a new machine; its Debian
  and Ubuntu lines; and the certificate in step 5. If one of them
  fails, the tool's own documentation is the authority. Nor this
  template's own picture on a deployed machine: see "The picture, and
  other files beside the page".

**Is the machine already set up?** If it already runs a World-wide WAD
site, skip "Setting up the machine, once" and start at "Installing":
the user, the settings folder and nginx's part are all there. Two
things to watch for there. Choose a port that nothing else on the
machine uses, as "Installing" says. And if `/etc/wwwad/allowed.txt`
exists, the other sites are using it as their list of who may join
in, and this site will share it; to give this one a list of its own,
use another file name wherever step 3 has that one. If the machine
runs nginx for other things and no site of this kind, read the note on
nginx in "Setting up the machine" before running anything there.

To see what such a machine has, before changing anything. These only
read, and what they print is ports, public addresses and the names of
files, with no key and nobody's address:

```
id wwwad
node --version; npm --version; uv --version; git --version; nginx -v
ls -l /opt/ /etc/nginx/wwwad/
grep -H -E 'listen|server_name|proxy_pass|location|alias' /etc/nginx/wwwad/*.conf
sudo sh -c 'ls -l /etc/wwwad/; grep -H -E "^(PORT|WWWAD_PUBLIC_URL|WWWAD_ALLOWED_EMAILS|WWWAD_ALLOWED_BOTS|WWWAD_SERVE_STATIC)=" /etc/wwwad/*.env'
sudo nginx -T 2>/dev/null | grep -E '^\s*(include|listen)' | sort | uniq -c
```

What to read from it:

- **Which ports and names are taken.** This site needs one of each to
  itself.
- **Who provides `https`.** If nginx listens on port 80 only,
  something in front of it does: step 5 ends after the site's file,
  and this site's name must be added to whatever that is.
- **Who serves the other sites' static files.** A `location` with an
  `alias` in a site's nginx file, and `WWWAD_SERVE_STATIC=no` in its
  settings, say that nginx serves that site's. Whether this one is to
  be the same is for you to decide, now: "The picture, and other files
  beside the page", below, has both ways, and the choice is a line in
  step 3 and a block in step 5.

The `sudo sh -c` on the fifth line matters. Where `/etc/wwwad/` is
closed to ordinary users, `sudo grep ... /etc/wwwad/*.env` finds
nothing: the shell fills in the `*` before `sudo` runs, as you, and
you cannot see into the folder.

## What you need

- A Linux machine that the internet can reach on ports 80 and 443, on
  which you can use `sudo`. A small virtual server is plenty.
- A name for the site whose DNS you control, pointed at that machine:
  `courtyard.example.org`.
- A Google account, to make the sign-in client.

## What it is

| | |
|---|---|
| Address | `https://courtyard.example.org` |
| Folder | `/opt/courtyard` |
| Service | `courtyard`, from `deploy/courtyard.service` |
| Port | 8780, on `127.0.0.1` (need not be the one `npm run serve` uses on your own machine) |
| Settings | `/etc/wwwad/courtyard.env` |
| Who may join in | `/etc/wwwad/allowed.txt` |
| nginx | `/etc/nginx/wwwad/courtyard.conf`, from `deploy/nginx.conf` |
| Files beside the page | `/opt/courtyard/static/pictures`, at `/static/pictures/` |

One process serves everything: the page, the WebSocket, sign-in, and
the files in `static/` that `place.json` lists. It is wwwad-core's
server, which `npm ci` fetches at the commit `package.json` names.
nginx stands in front of it and provides `https`.

## Setting up the machine, once

It needs `git`, Node 22 or later, `uv` and nginx. On Debian or Ubuntu:

```
sudo apt update
sudo apt install -y git nginx curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
curl -LsSf https://astral.sh/uv/install.sh | sudo env UV_INSTALL_DIR=/usr/local/bin sh
```

On Arch Linux:

```
sudo pacman -S --needed git nginx nodejs npm uv
sudo systemctl enable --now nginx
```

A user for the server to run as, and a folder for settings. The user's
home must not be under `/home`, which the service is not allowed to
see:

```
sudo useradd --system --create-home --home-dir /var/lib/wwwad --shell /usr/sbin/nologin wwwad
sudo mkdir /etc/wwwad
```

(On Arch the shell is `/usr/bin/nologin`.)

nginx, set up to pass requests on as the server needs (the `Host`
header unchanged, the WebSocket upgrade, long timeouts). **This
replaces nginx's whole configuration, so do it only on an nginx that
serves nothing else.** The first line keeps the configuration that was
there, and does nothing if a copy has been kept already:

```
[ -e /etc/nginx/nginx.conf.orig ] || sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.orig
sudo curl -fsS -o /etc/nginx/nginx.conf https://raw.githubusercontent.com/gpjt/wwwad-core/main/deploy/nginx.conf
sudo mkdir -p /etc/nginx/wwwad
sudo nginx -t && sudo systemctl reload nginx
```

On Debian and Ubuntu, change that file's `user` line first, as the file
itself says.

If this machine's nginx already serves other things, leave its
configuration alone. wwwad-core's `docs/DEPLOY.md` says what to add to
it ("Setting up the machine, once", at the end). That way has not been
tried.

## Installing

The site's server needs a port to itself. This guide uses 8780. Check
that nothing on the machine has it:

```
ss -ltn | grep -w 8780 || echo "port 8780 is free"
```

If something does, choose another, and use it for `PORT=` in step 3
and in `deploy/nginx.conf`.

**Before step 1, on your own machine:** the site's real name, address
and port must be in the repository, committed and pushed. Step 4
copies the service file out of the clone and step 5 the nginx file,
so what they say is what the machine gets. To see that none of the
template's are left (it lists them, and should list nothing under
`deploy/`):

```
npm run leftovers
```

1. **The code, the page and the server.** Use your own repository's
   address:

   ```
   sudo git clone https://github.com/<you>/<your-site>.git /opt/courtyard
   sudo chown -R wwwad:wwwad /opt/courtyard
   sudo -u wwwad -H bash -c "cd /opt/courtyard && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
   ```

   The first line says `Cloning into '/opt/courtyard'...`. The third
   takes a minute or so and prints three things in turn. `npm ci` ends
   with `added 3 packages` (it may warn about a missing `.npmignore`,
   or about a setting it does not know, `allow-git`: both harmless).
   The build says `built dist/index.html from 6 parts and the shared
   code`, with the size. `uv sync` may fetch a Python first, and ends
   with `Installed 2 packages` and a line each for `websockets` and
   `wwwad-server`. (Seen on a developer's machine, 18 December 2026;
   the count of parts is the template's, and yours may differ.)

2. **Google sign-in.** Follow wwwad-core's `docs/SIGN-IN-SETUP.md`,
   Part 2 ("a deployed site"):
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, or
   [on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   It walks through Google's console and ends with a client ID and a
   client secret. The redirect address to give Google is:

   ```
   https://courtyard.example.org/auth/google/callback
   ```

3. **Settings.** The secrets are typed or pasted at prompts that do
   not show them, straight into the file. They are never put in the
   repository, and never given to a coding agent.

   **Run these three blocks one at a time**, answering each prompt
   before going on. Pasted together, a prompt can take the line after
   it as its answer. First the client ID:

   ```
   read -r -p "Google client ID: " CID
   ```

   Then the client secret, which is not shown as you paste it:

   ```
   read -rs -p "Google client secret: " CSECRET && echo
   ```

   Then write the file, in the same terminal:

   ```
   F=/etc/wwwad/courtyard.env
   echo "PORT=8780" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://courtyard.example.org" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt" | sudo tee -a $F > /dev/null
   unset CID CSECRET
   sudo chown root:wwwad /etc/wwwad/courtyard.env
   sudo chmod 640 /etc/wwwad/courtyard.env
   ```

   To see that the client ID went in whole, without showing anything:

   ```
   sudo grep -c 'apps.googleusercontent.com$' /etc/wwwad/courtyard.env
   ```

   It should print `1`. If it prints `0`, a prompt took the wrong
   thing. Remove the file and do this step again:

   ```
   sudo rm /etc/wwwad/courtyard.env
   ```

   **If another site on the machine already uses the same Google
   client** (one client for all your sites is what the sign-in guide
   recommends), there is nothing to type: its two lines can be copied
   from that site's settings without being shown. In place of the
   three blocks above, with that site's name for `othersite`. First,
   so that `sudo` asks for your password now and not in the middle of
   the next block:

   ```
   sudo -v
   ```

   Then:

   ```
   F=/etc/wwwad/courtyard.env
   echo "PORT=8780" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://courtyard.example.org" | sudo tee -a $F > /dev/null
   sudo grep -E '^WWWAD_GOOGLE_CLIENT_(ID|SECRET)=' /etc/wwwad/othersite.env | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt" | sudo tee -a $F > /dev/null
   sudo chown root:wwwad $F
   sudo chmod 640 $F
   ```

   The session secret is new: each site has its own. Google must still
   be given this site's redirect address (step 2).

   Either way, to see what went into the file, by name and with no
   value:

   ```
   sudo sh -c 'cut -d= -f1 /etc/wwwad/courtyard.env; grep -c "apps.googleusercontent.com$" /etc/wwwad/courtyard.env; ls -l /etc/wwwad/courtyard.env'
   ```

   It should print six names (`PORT`, `WWWAD_PUBLIC_URL`,
   `WWWAD_GOOGLE_CLIENT_ID`, `WWWAD_GOOGLE_CLIENT_SECRET`,
   `WWWAD_SESSION_SECRET`, `WWWAD_ALLOWED_EMAILS`), then `1`, then the
   file as `-rw-r-----` and `root wwwad`. (A site whose static files
   nginx serves has a seventh, `WWWAD_SERVE_STATIC`: see "The picture,
   and other files beside the page".)

   Then the people who may join in, one Google account's address to a
   line, starting with your own. The server reads this file again
   whenever it changes:

   ```
   sudoedit /etc/wwwad/allowed.txt
   sudo chown root:wwwad /etc/wwwad/allowed.txt
   sudo chmod 640 /etc/wwwad/allowed.txt
   ```

4. **The service.**

   ```
   sudo cp /opt/courtyard/deploy/courtyard.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now courtyard
   ```

   Give the server a few seconds, then read its log. `systemctl` comes
   back as soon as the server has been started, before it has written
   anything: read in the same breath, the log stops at "Started".

   ```
   sudo journalctl -u courtyard -n 20 --no-pager
   ```

   The log should say `listening on http://127.0.0.1:8780/` and should
   not carry a warning that no sign-in is set up. It should also say
   `serving /static/pictures/ from /opt/courtyard/static/pictures`.

5. **nginx, and `https`.** First see that the file in the clone has
   your site's name and port, and not the template's:

   ```
   grep -E 'server_name|proxy_pass' /opt/courtyard/deploy/nginx.conf
   ```

   If it says `courtyard.example.org`, stop: change it in the
   repository, push, and update the clone ("Updating"). Then the
   site's file:

   ```
   sudo cp /opt/courtyard/deploy/nginx.conf /etc/nginx/wwwad/courtyard.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

   Then `https`. If another web server in front of this nginx provides
   it, which is the arrangement this guide was tried in, see that it
   does so for this site's name, and leave out the rest of this step.

   Otherwise nginx provides it, with a certificate from Let's Encrypt.
   certbot fetches one, and edits the site's file to use it and to
   send `http` on to `https`. None of this has been tried. certbot
   comes from the system's packages. On Debian or Ubuntu:

   ```
   sudo apt install -y certbot python3-certbot-nginx
   ```

   On Arch Linux:

   ```
   sudo pacman -S --needed certbot certbot-nginx
   ```

   Then, on either:

   ```
   sudo certbot --nginx -d courtyard.example.org
   ```

## Checking it

From the inside outwards, so that a failure says which part is at
fault. On the machine, the site's own server:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8780/
```

Then nginx, asked for the site by name:

```
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: courtyard.example.org' http://127.0.0.1/
```

Each should print `200`. If the first does not, look at the service
and its log (step 4); if only the second does not, at the site's nginx
file (step 5). (Where certbot has set nginx to send `http` on to
`https`, the second should print `301` instead. That has not been
tried.)

The picture, from the site's own server:

```
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' http://127.0.0.1:8780/static/pictures/interstice.jpg
```

It should print `200 image/jpeg`. If it prints `404`, look in the
service's log for the line about `/static/pictures/`: it says where
the server is looking, or that it has been told not to serve them.

Then from anywhere, the site as the world sees it:

```
curl -s -o /dev/null -D - https://courtyard.example.org/ | head -5
curl -s -o /dev/null -D - https://courtyard.example.org/auth/google/login | grep -i '^location' | grep -o 'redirect_uri=[^&]*'
```

The first should answer `200` with `text/html`. The second should
print this, which is the address you gave Google in step 2 with `%3A`
for its colon and `%2F` for each slash:

```
redirect_uri=https%3A%2F%2Fcourtyard.example.org%2Fauth%2Fgoogle%2Fcallback
```

If it starts `http%3A`, `WWWAD_PUBLIC_URL` is not reaching the server:
look at the settings file of step 3. If it prints nothing, the server
has no sign-in settings, and its log says so as it starts. (The
command shows only that one part of the address the server sends
people to. The rest carries your client ID, which nobody helping you
needs to see.)

And the files beside the page, as the world gets them. On the machine,
where the files are to compare with:

```
sudo -u wwwad -H bash -c "cd /opt/courtyard && node node_modules/wwwad-core/scripts/static.cjs check https://courtyard.example.org"
```

It asks the site for a file from each folder and should say `ok` for
each, with its type and size. The last line for each gives the name
the reply is signed with, which is the outermost web server's and
says nothing of who read the file, and then whether part of the file
can be asked for, which does: the site's own server sends a file
whole or not at all, and a web server that reads the file itself will
send part of one.

Then in a browser:

1. The page loads and you are walking in the courtyard. The doorway
   in the east wall has a picture of a tower drawn in ink in it. If
   it is a plain sheet of moving colour, the picture is not arriving:
   the check above says what the site answers for it.
2. "Sign in with Google", then "Join in": choose a name and a colour.
3. Open the site in a second browser, or on a phone, sign in and join
   in there too, and see yourself; say something. Until that second
   browser has joined in it is only watching, and a watcher is shown
   everyone with a number for a name and a colour picked at random:
   your own colour will look wrong from there, and is meant to.
4. Walk into the portal, and press Back to return.
5. On a phone: walk, look, and open the chat.

If signing in fails, `docs/SIGN-IN-SETUP.md` has a section on what goes
wrong. The server's own account of it is in:

```
sudo journalctl -u courtyard -n 50
```

## Updating

```
sudo -u wwwad -H bash -c "cd /opt/courtyard && git pull && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
sudo systemctl restart courtyard
```

`npm ci` empties `node_modules`, which takes the server's Python
environment with it; that is why `uv sync` runs every time, and why the
service is restarted. A restart drops everyone for a few seconds; pages
reconnect by themselves.

When only the page or the files in `static/` have changed
(`package.json` and `place.json` untouched), this is enough, with no
restart:

```
sudo -u wwwad -H bash -c "cd /opt/courtyard && git pull && npm run build"
```

## The picture, and other files beside the page

There are two ways to serve them, and which to use is your decision
as the site's owner: an agent helping you should ask, and not choose
for you. Decide before step 3, since the second way adds a line to the
settings file and a block to the nginx file. In short: the first needs
nothing set up and suits pictures and small models; the second is what
a web server is for, sends big files well, and is a little more to get
right. The outline below adds the second to a site that is already
running, which is the order `STATIC.md` gives; a site can also be
installed with both in place from the start, as one has been.

**The site's own server serves them.** This is what the steps above
do as they stand, and nothing needs setting up: what `place.json`
lists under `static` is served from the site's folder at the address
given there. Adding a picture is a `git pull` on the machine, with no
restart; adding a folder to the list in `place.json` needs the
restart. The server sends a file whole and gives it ten seconds to go,
which suits pictures and small models.

**nginx serves them in the server's place.** For bigger files, or
because the machine's other sites are set up so. The account is
wwwad-core's `docs/STATIC.md`
(`node_modules/wwwad-core/docs/STATIC.md`, "A web server in front:
nginx"): follow it in its order, which leaves no moment when the files
are not served. In outline:

1. Install the site as above, with its own server sending the files.
2. Add a block for each folder to the site's `server` block in
   `deploy/nginx.conf`, in the repository. This prints them, with the
   folder as it is on the machine where it is run:

   ```
   sudo -u wwwad -H bash -c "cd /opt/courtyard && node node_modules/wwwad-core/scripts/static.cjs nginx"
   ```

   Push, update the clone, copy the file to nginx and reload it (step
   5), and ask nginx for a file as `STATIC.md` shows.
3. Only then add `WWWAD_SERVE_STATIC=no` to the settings and restart
   the service:

   ```
   echo "WWWAD_SERVE_STATIC=no" | sudo tee -a /etc/wwwad/courtyard.env > /dev/null
   sudo systemctl restart courtyard
   ```

   The log then says that `/static/pictures/` is not served from
   here, and the site's own port answers `404` for a picture.
4. Run the check of the files under "Checking it". It should say `ok`,
   and that part of a file can be asked for.

Either way, everything in a listed folder is sent to anyone who asks.
Neither sends anything from outside those folders, or anything whose
name starts with a dot.

Status of this section: the server serving the template's picture was
tried on a developer's machine only. Sites built on the same
wwwad-core have been deployed with pictures served both ways, one of
them made from this template, with nginx serving from its first day.

## Voice

`place.json` turns voice chat on (`"voice": {"radius": 12}`);
wwwad-core's `docs/VOICE.md` (`node_modules/wwwad-core/docs/VOICE.md`)
is the owner's guide, with what it costs in traffic and what each
setting does. To turn it off, take that entry out of `place.json` in
the repository and update: the buttons go, and the server hands out
no voice connections.

A page that listens or speaks opens a second WebSocket, at `/voice`,
beside the ordinary one at `/ws`. `location /` in this site's nginx
file covers both, and how a WebSocket is passed on is set once for
every site, so nginx needs nothing more. (Two sites built on
wwwad-core have run voice behind nginx set up this way since December
2026. This template's own copy has not been deployed with voice.)

After a restart the service's log should say that voice is on:

```
sudo journalctl -u courtyard -n 30 --no-pager | grep -i voice
```

It should read `voice is on: heard within 12 m, at most 4 voices to a
listener`. Then, in two browsers signed in as two people, standing
near each other, both joined in:

1. Each has a loudspeaker and a microphone at the top right, the
   microphone with a line through it.
2. In both, press the loudspeaker. In one, press the microphone and
   say yes when the browser asks. Speak: the other should hear it.
   Use headphones on at least one if they are in the same room.
3. Walk one of them away: the voice should fade, and be gone by
   twelve metres.

Someone who has not joined in sees neither button: that is as it
should be, since only people who have joined in can speak or hear.
(A site with a sound of its own shows its loudspeaker to everyone,
for that sound, and the microphone only to those who have joined in.)

**If the sound and a microphone are on and nothing is heard**, open
the browser's developer tools on the listening page, on its Network
tab, filtered to WebSockets (`WS`), and press the loudspeaker off and
on. There should be a second connection, to `/voice?ticket=...`, that
stays open. If it fails or closes at once, the trouble is between the
browser and the site's server, and `/voice` not being passed on as a
WebSocket is the first thing to suspect. If it stays open, the
trouble is in the page.

## Bots

A bot is a separate program that joins in as a visitor: a character
that stands or walks somewhere and answers when spoken to
(wwwad-core's `docs/BOTS.md`). Nothing about a bot is kept in this
repository. Your part, as the site's owner, is a list of the bots you
let in, one `Name: key` line each, and a setting that names it:

```
sudo touch /etc/wwwad/courtyard-bots.txt
sudo chown root:wwwad /etc/wwwad/courtyard-bots.txt
sudo chmod 640 /etc/wwwad/courtyard-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/courtyard-bots.txt" | sudo tee -a /etc/wwwad/courtyard.env > /dev/null
sudo systemctl restart courtyard
```

A bot's own instructions say how to add its line.

## Taking it down

```
sudo systemctl disable --now courtyard
sudo rm /etc/systemd/system/courtyard.service /etc/nginx/wwwad/courtyard.conf
sudo systemctl daemon-reload
sudo nginx -t && sudo systemctl reload nginx
```

The folder `/opt/courtyard` and the settings in `/etc/wwwad/` are left
for you to remove.
