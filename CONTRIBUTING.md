# Contributing

Thanks for helping improve `mpp-proxy`.

## Development

```bash
npm install
echo "JWT_SECRET=$(openssl rand -hex 32)" > .dev.vars
echo "MPP_SECRET_KEY=$(openssl rand -hex 32)" >> .dev.vars
npm run dev
```

## Before opening a pull request

Run the checks that exist in this repo:

```bash
npm run check
npm test
```

`npm run check` checks formatting, lint rules and types with [Vite+](https://viteplus.dev), configured in `vite.config.ts`. It needs Node.js 22.18 or later on the 22.x line, 24.11 or later on the 24.x line, or 26 or later. Run `npm run check:fix` to format the code and apply safe lint fixes.

If you change runtime bindings or checked-in defaults, regenerate `worker-configuration.d.ts` with:

```bash
npm run cf-typegen
```

## Pull requests

- keep changes focused
- update docs when defaults or behavior change
- include validation notes for local testing, especially around the MPP payment flow
