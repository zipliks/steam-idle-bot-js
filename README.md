# Steam Idle Bot

Bot for idling Steam games to farm trading cards.

## Setup

```bash
npm install
```

## Configuration

Edit `index.js` to add accounts. Credentials should be set via environment variables:

```bash
export STEM_LOGIN_1="username"
export STEM_PASS_1="password"
export STEM_SECRET_1="shared_secret"

export STEM_LOGIN_2="username2"
export STEM_PASS_2="password2"
export STEM_SECRET_2="shared_secret2"
```

Or create a `.env` file (add to `.gitignore`):
```
STEM_LOGIN_1=username
STEM_PASS_1=password
STEM_SECRET_1=shared_secret
```

## Run

```bash
node index.js
```

Or for Heroku:
```
worker: node index.js
```

## Notes

- Set persona to Invisible to appear offline
- Automatically responds to friend messages
- Reconnects on error after 1 hour
- VAC ban status and account limitations are logged

## Getting App IDs

Find app IDs on Steam store pages or SteamDB.