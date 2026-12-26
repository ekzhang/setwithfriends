# setparty

A multiplayer puzzle party game.

## Development

Use Node.js 20, npm 10, the Firebase CLI, and Java for the Firebase emulators.

```sh
npm install -g firebase-tools
npm ci
npm ci --prefix functions
npm run develop
```

Open http://localhost:5173. The emulator UI is available at
http://localhost:4000. Local development uses the isolated `demo-setparty`
project; no production credentials are needed.

```sh
npm test
npm run lint
npm run build:dev
npm run build --prefix functions
```

To build against a real Firebase project, copy `.env.example` to `.env.local`
and fill in the Firebase web app configuration. Enable Realtime Database and the
anonymous and Google authentication providers. Run `npm run build`.

## License

MIT. Based on [Set with Friends](https://github.com/ekzhang/setwithfriends) by
Eric Zhang and Cynthia Du. See [LICENSE.txt](LICENSE.txt) for the original
copyright and license. This project is not affiliated with the official SET card
game.
