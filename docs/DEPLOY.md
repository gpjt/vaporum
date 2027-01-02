# Deploying Vaporum Base

The public site is `https://vaporum.gpjt.dev`. Giles runs the commands
on an existing WWWAD server. Keep Vivian's watcher preview separate.
The shared nginx listens on port 80, includes `/etc/nginx/wwwad/*.conf`
and sits behind the HTTPS front end. Install only Vaporum's server
block. Use the existing `wwwad` account and shared email blocklist.
For routine releases go straight to [Updating](#updating), then
[Checking it](#checking-it). Use [Installing](#installing) only to
set up a fresh copy. The common proxy settings are in
`node_modules/wwwad-core/docs/DEPLOY.md` at the version installed by
`npm ci`.

## Checking the shared host

To see what such a machine has, before changing anything. These only
read, and what they print is ports, public addresses and the names of
files, with no key and nobody's address:

```
id wwwad
node --version; npm --version; uv --version; git --version; nginx -v
ls -l /opt/ /etc/nginx/wwwad/
grep -H -E 'listen|server_name|proxy_pass|location|alias' /etc/nginx/wwwad/*.conf
sudo sh -c 'ls -l /etc/wwwad/; grep -H -E "^(PORT|WWWAD_PUBLIC_URL|WWWAD_ALLOWED_EMAILS|WWWAD_BLOCKED_EMAILS|WWWAD_ALLOWED_BOTS|WWWAD_SERVE_STATIC)=" /etc/wwwad/*.env'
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
  settings, say that nginx serves that site's files. Vaporum includes
  both nginx locations from the first deployment. Check both before
  switching off the application server's static file handling.

The `sudo sh -c` on the fifth line matters. Where `/etc/wwwad/` is
closed to ordinary users, `sudo grep ... /etc/wwwad/*.env` finds
nothing: the shell fills in the `*` before `sudo` runs, as you, and
you cannot see into the folder.

## Production settings

| Setting | Value |
|---|---|
| Address | `https://vaporum.gpjt.dev` |
| Folder | `/opt/vaporum` |
| Service | `vaporum`, from `deploy/vaporum.service` |
| Port | `127.0.0.1:8770` |
| Settings | `/etc/wwwad/vaporum.env` |
| Who may join in | Any verified Google account except those in `/etc/wwwad/blocked.txt` |
| nginx | `/etc/nginx/wwwad/vaporum.conf`, from `deploy/nginx.conf` |
| Public pictures | `/opt/vaporum/static/pictures`, at `/static/pictures/` |
| Station sounds | `/opt/vaporum/static/sounds`, at `/static/sounds/` |

The service handles the page, Google sign-in, presence at `/ws` and
voice at `/voice`. Both static directories are public. Keep keys, the
email lists and private reference files out of them.

## Opening Vaporum

The move to open membership is complete. Virtua uses exactly one
email setting, `WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt`.
The shared file belongs to `root:wwwad` with mode 640. The former
allowlist was deleted. Never create an empty replacement, overwrite
the shared list or roll back to a server that requires the old policy.

Check the current invocation without printing visitors' addresses.
Expect the blocklist confirmation and HTTP 200.

```
sudo journalctl -u vaporum "_SYSTEMD_INVOCATION_ID=$(systemctl show -p InvocationID --value vaporum)" --no-pager |
  grep -Fq 'anyone with a Google account may join in, but for those listed in /etc/wwwad/blocked.txt' &&
  echo 'Shared blocklist active'
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8770/
```

Giles verified sign-in with an account outside the former allowlist.
For a repeat check use an eligible account and a second joined visitor.
Custom avatars stay disabled. Anyone may watch. A blank blocklist
excludes nobody. If the file becomes unreadable, nobody new can join.

Editing the list needs no restart. Changes apply on the next connection
to each site using it. Existing visitors stay connected until they
leave or the service restarts. Arrival logs
include names and email addresses. Keep those logs private. See
`node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, “Keeping someone
out of an open site”.

Vaporum links to the [shared privacy page](https://wwwad.gpjt.dev/privacy.html)
before and after joining. Check it against the host settings and
`node_modules/wwwad-core/docs/PRIVACY.md` when data handling changes.

If an update fails, use a known working revision with blocklist
support. Leave the settings and shared list in place.

## Installing

The Interstice uses port 8780 on this host. Check the local listeners
before first installation. The first command should show no rows. The
second checks access to the existing list without showing any addresses.

```
ss -Hltn 'sport = :8770'
sudo -u wwwad test -r /etc/wwwad/blocked.txt && echo 'Blocklist readable'
```

If the port is taken, choose a free port and change this guide and
`deploy/nginx.conf` together before deploying.

**Before step 1, on your own machine:** the site's real name, address
and port must be in the repository, committed and pushed. Step 4
copies the service file out of the clone and step 5 the nginx file,
so what they say is what the machine gets. To see that none of the
template's are left (it lists them, and should list nothing under
`deploy/`):

```
npm run leftovers
```

1. **Clone and build.** Run this on the WWWAD host.

   ```
   sudo git clone https://github.com/gpjt/vaporum.git /opt/vaporum &&
   sudo chown -R wwwad:wwwad /opt/vaporum &&
   sudo -u wwwad -H bash -c "cd /opt/vaporum && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build"
   ```

   Expect the clone, production npm dependencies, installation of
   `websockets` and `wwwad-server`, then a build of `dist/index.html`.
   An `allow-git` warning is expected with some npm versions.

2. **Google sign-in.** Follow wwwad-core's `docs/SIGN-IN-SETUP.md`,
   Part 2 ("a deployed site"):
   `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, or
   [on GitHub](https://github.com/gpjt/wwwad-core/blob/main/docs/SIGN-IN-SETUP.md).
   If reusing a Google client, add Vaporum to its authorised redirect
   URIs and keep all the other sites' entries. Use this exact URI.

   ```
   https://vaporum.gpjt.dev/auth/google/callback
   ```

3. **Settings.** The secrets are typed or pasted at prompts that do
   not show them, straight into the file. They are never put in the
   repository, and never given to a coding agent.

   For either method, start with a new file. Stop if it already
   exists and inspect the service configuration before changing it.

   ```
   if sudo test -e /etc/wwwad/vaporum.env; then
     echo "Stop here. The Vaporum settings file already exists."
   else
     sudo install -o root -g wwwad -m 640 /dev/null /etc/wwwad/vaporum.env && echo "New settings file ready"
   fi
   ```

   For a shared Google client, skip to **If another site** below.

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
   F=/etc/wwwad/vaporum.env
   echo "PORT=8770" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://vaporum.gpjt.dev" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_ID=$CID" | sudo tee -a $F > /dev/null
   echo "WWWAD_GOOGLE_CLIENT_SECRET=$CSECRET" | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt" | sudo tee -a $F > /dev/null
   unset CID CSECRET
   sudo chown root:wwwad /etc/wwwad/vaporum.env
   sudo chmod 640 /etc/wwwad/vaporum.env
   ```

   To see that the client ID went in whole, without showing anything:

   ```
   sudo grep -c 'apps.googleusercontent.com$' /etc/wwwad/vaporum.env
   ```

   It should print `1`. If it prints `0`, stop and check the new
   file locally. Repeat the prompts and write block only for the fresh
   installation. Never replace a live settings file this way.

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
   F=/etc/wwwad/vaporum.env
   echo "PORT=8770" | sudo tee $F > /dev/null
   echo "WWWAD_PUBLIC_URL=https://vaporum.gpjt.dev" | sudo tee -a $F > /dev/null
   sudo grep -E '^WWWAD_GOOGLE_CLIENT_(ID|SECRET)=' /etc/wwwad/othersite.env | sudo tee -a $F > /dev/null
   echo "WWWAD_SESSION_SECRET=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')" | sudo tee -a $F > /dev/null
   echo "WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt" | sudo tee -a $F > /dev/null
   sudo chown root:wwwad $F
   sudo chmod 640 $F
   ```

   The session secret is new: each site has its own. Google must still
   be given this site's redirect address (step 2).

   Either way, to see what went into the file, by name and with no
   value:

   ```
   sudo sh -c 'cut -d= -f1 /etc/wwwad/vaporum.env; grep -c "apps.googleusercontent.com$" /etc/wwwad/vaporum.env; ls -l /etc/wwwad/vaporum.env'
   ```

   It should print six names (`PORT`, `WWWAD_PUBLIC_URL`,
   `WWWAD_GOOGLE_CLIENT_ID`, `WWWAD_GOOGLE_CLIENT_SECRET`,
   `WWWAD_SESSION_SECRET`, `WWWAD_BLOCKED_EMAILS`), then `1`, then the
   file as `-rw-r-----` and `root wwwad`. Add the seventh setting,
   `WWWAD_SERVE_STATIC=no`, after the nginx range checks below.

   The shared list already exists. Leave its contents and permissions
   unchanged.

4. **The service.**

   ```
   sudo cp /opt/vaporum/deploy/vaporum.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now vaporum
   ```

   Give the server a few seconds, then read its log. `systemctl` comes
   back as soon as the server has been started, before it has written
   anything: read in the same breath, the log stops at "Started".

   ```
   sudo journalctl -u vaporum -n 20 --no-pager | grep -E 'listening on|serving /static/|no sign-in|anyone with a Google account'
   ```

   The log should say `listening on http://127.0.0.1:8770/` and should
   not carry a warning that no sign-in is set up. It should also say
   `serving /static/pictures/ from /opt/vaporum/static/pictures` and
   the corresponding line for sounds on first installation. Once
   nginx takes over both directories these two lines go away.

5. **nginx, and `https`.** First see that the file in the clone has
   your site's name and port, and not the template's:

   ```
   grep -E 'server_name|proxy_pass' /opt/vaporum/deploy/nginx.conf
   ```

   Expect `vaporum.gpjt.dev` and `http://127.0.0.1:8770`. If either
   differs, stop and correct the repository first. Then install only
   the site's file:

   ```
   sudo cp /opt/vaporum/deploy/nginx.conf /etc/nginx/wwwad/vaporum.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

   Arrange DNS and HTTPS on the existing front end. Route
   `vaporum.gpjt.dev` to this host's port 80, preserving the Host
   header and WebSocket upgrades for both `/ws` and `/voice`.
   Confirm the front end has a certificate covering this name.

## Checking it

From the inside outwards, so that a failure says which part is at
fault. On the machine, the site's own server:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8770/
```

Then nginx, asked for the site by name:

```
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: vaporum.gpjt.dev' http://127.0.0.1/
```

Each should print `200`. If the first fails, check the service and its
log in step 4. If only the second fails, check the nginx file in step 5.

Check the two aliases through nginx. Run this on the host while the
site is served over HTTP on loopback. Each response should be `206`
and one byte. A `403` means nginx may lack access to a directory.

```
for file in pictures/interstice.jpg sounds/airlock.mp3; do
  curl -sS -r 0-0 -o /dev/null -w '%{http_code} %{content_type} %{size_download}\n' -H 'Host: vaporum.gpjt.dev' "http://127.0.0.1/static/$file"
done
```

**First installation only.** After both pass, let nginx serve the
files alone. On the existing host `WWWAD_SERVE_STATIC=no` is already
set. Skip this block for routine checks. A restart disconnects visitors.

```sh
F=/etc/wwwad/vaporum.env
sudo grep -q '^WWWAD_SERVE_STATIC=' "$F"
case $? in
  0) echo "Static setting already present. Check it locally." ;;
  1) echo "WWWAD_SERVE_STATIC=no" | sudo tee -a "$F" > /dev/null &&
     sudo systemctl restart vaporum ;;
  *) echo "Could not read the file. Stop here." ;;
esac
```

Wait for startup, then check the application port. Both files should
now give `404` here while nginx still returns `206` above.

```
for file in pictures/interstice.jpg sounds/airlock.mp3; do
  curl -sS -o /dev/null -w '%{http_code}\n' "http://127.0.0.1:8770/static/$file"
done
```

Then from anywhere, the site as the world sees it:

```
curl -s -o /dev/null -D - https://vaporum.gpjt.dev/ | head -5
curl -s -o /dev/null -D - https://vaporum.gpjt.dev/auth/google/login | grep -i '^location' | grep -o 'redirect_uri=[^&]*'
```

The first should answer `200` with `text/html`. The second should
print this, which is the address you gave Google in step 2 with `%3A`
for its colon and `%2F` for each slash:

```
redirect_uri=https%3A%2F%2Fvaporum.gpjt.dev%2Fauth%2Fgoogle%2Fcallback
```

If it starts `http%3A`, `WWWAD_PUBLIC_URL` is not reaching the server:
look at the settings file of step 3. If it prints nothing, check the
HTTP response and the sign-in status in the startup log. (The
command shows only that one part of the address the server sends
people to. The rest carries your client ID, which nobody helping you
needs to see.)

And the files beside the page, as the world gets them. On the machine,
where the files are to compare with:

```
sudo -u wwwad -H bash -c "cd /opt/vaporum && node node_modules/wwwad-core/scripts/static.cjs check https://vaporum.gpjt.dev"
```

It asks the site for a file from each folder and should say `ok` for
each, with its type and size. The last line for each gives the name
the reply is signed with, which is the outermost web server's and
says nothing of who read the file, and then whether part of the file
can be asked for, which does: the site's own server sends a file
whole or not at all, and a web server that reads the file itself will
send part of one.

Then in a browser:

1. Start in Arrivals. Turn on the loudspeaker and listen for fans
   and conversations. Look for the Interstice Concourse in the
   doorway on the south wall beside Tickets. If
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

For sign-in failures see `node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`.
Inspect the log locally. It can contain visitors’ names and emails.
Keep it out of chat and Git.

```
sudo journalctl -u vaporum -n 50
```

## Updating

On Virtua check what the checkout will pick up. A push alone says
nothing about which revision visitors are running.

```sh
sudo -u wwwad -H git -C /opt/vaporum status --short --branch
sudo -u wwwad -H git -C /opt/vaporum log -1 --oneline
ls -l /opt/vaporum/node_modules/wwwad-core/server/.venv/bin/wwwad-server
```

**Use the full update if `package.json` or `place.json` changed** since
the installed revision. This includes a pin moved just for a test tool.
Also use it to recover a missing server executable. Stop on any error
and check the executable before restarting.

```
sudo -u wwwad -H bash -c "cd /opt/vaporum && git pull --ff-only && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build && test -x node_modules/wwwad-core/server/.venv/bin/wwwad-server" &&
sudo systemctl restart vaporum
```

**Never run `npm ci` alone on the server.** It empties `node_modules`,
including the Python environment. The running process can appear
healthy until a restart or reboot fails. Always follow the install
with the Python sync, build and restart. Visitors disconnect briefly
and their pages reconnect automatically.

For page or static asset edits alone, with `package.json` and
`place.json` unchanged, rebuild without restarting. Documentation alone
needs no deployment.

```
sudo -u wwwad -H bash -c "cd /opt/vaporum && git pull --ff-only && npm run build"
```

The build refuses to write the page if installed revisions differ
from the pins. Use the full update to fix that. A `NOTE` about a missing
Python environment means the page built but the service needs repair.
Use the full update now, before the next restart.

After either update confirm the revision, check the service and follow
[Checking it](#checking-it). Reload existing tabs for the new page.
Service or nginx configuration changes also need the relevant install
step. A pull alone does not replace the installed copies.

```sh
sudo -u wwwad -H git -C /opt/vaporum log -1 --oneline
systemctl is-active vaporum
```

## Changing the static folders

Regenerate the locations on the host if the static mappings in
`place.json` change. Review the paths and update `deploy/nginx.conf`
in the repository before installing the updated file as in step 5.

```
sudo -u wwwad -H bash -c "cd /opt/vaporum && node node_modules/wwwad-core/scripts/static.cjs nginx"
```

See the shared `node_modules/wwwad-core/docs/STATIC.md` for the
handover order. Adding or changing files inside an existing folder
does not require a restart. Repeat the public file check.

## Voice

`place.json` turns voice chat on (`"voice": {"radius": 12}`);
wwwad-core's `docs/VOICE.md` (`node_modules/wwwad-core/docs/VOICE.md`)
is the owner's guide, with what it costs in traffic and what each
setting does. To turn it off, take that entry out of `place.json` in
the repository and update. The microphone and live voices disappear.
The loudspeaker still controls station sounds.

A joined visitor using voice opens a second WebSocket at `/voice`
beside `/ws`. This site’s nginx `location /` covers both. Giles
completed the [two-device trial](VOICE-LISTENING.md) on the live site.

After a restart the service's log should say that voice is on:

```
sudo journalctl -u vaporum "_SYSTEMD_INVOCATION_ID=$(systemctl show -p InvocationID --value vaporum)" --no-pager | grep -F 'voice is on: heard within'
```

It should read `voice is on: heard within 12 m, at most 4 voices to a
listener`. Then, in two browsers signed in as two people, standing
near each other, both joined in:

1. Each has a loudspeaker and a microphone at the top right, the
   microphone with a line through it.
2. In both, press the loudspeaker. In one, press the microphone and
   say yes when the browser asks. Speak: the other should hear it.
   Use headphones on at least one if they are in the same room.
3. Walk apart indoors. The voice fades to silence at 12 m. On the
   surface, helmet radio holds its level through 12 m and cuts off
   beyond it. Use the [airlock check](VOICE-LISTENING.md#4--walk-both-thresholds)
   for the transitions. The server can still send silenced speech.

Watchers see the loudspeaker for station sounds. Only visitors who
have joined in can use the microphone or hear other visitors.

**If the sound and a microphone are on and nothing is heard**, open
the browser's developer tools on the listening page, on its Network
tab, filtered to WebSockets (`WS`), and press the loudspeaker off and
on. There should be a second connection, to `/voice?ticket=...`, that
stays open. If it fails or closes at once, the trouble is between the
browser and the site's server, and `/voice` not being passed on as a
WebSocket is the first thing to suspect. If it stays open, the
next checks are microphone permission, listener settings, range and
the [acoustic rules](DESIGN.md#visitor-voice-trial). Keep the ticket private.

## Bots

Vaporum currently admits no bots. This section is for a future change
requested by Giles. A bot is a separate program, a character
that stands or walks somewhere and answers when spoken to
(wwwad-core's `docs/BOTS.md`). Nothing about a bot is kept in this
repository. Your part, as the site's owner, is a list of the bots you
let in, one `Name: key` line each, and a setting that names it:

```
sudo touch /etc/wwwad/vaporum-bots.txt
sudo chown root:wwwad /etc/wwwad/vaporum-bots.txt
sudo chmod 640 /etc/wwwad/vaporum-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/vaporum-bots.txt" | sudo tee -a /etc/wwwad/vaporum.env > /dev/null
sudo systemctl restart vaporum
```

A bot's own instructions say how to add its line.

## Taking it down

```
sudo systemctl disable --now vaporum
sudo rm /etc/systemd/system/vaporum.service /etc/nginx/wwwad/vaporum.conf
sudo systemctl daemon-reload
sudo nginx -t && sudo systemctl reload nginx
```

The folder `/opt/vaporum` and the settings in `/etc/wwwad/` are left
for you to remove.
