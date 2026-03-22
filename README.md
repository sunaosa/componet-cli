# create-component-hill-cli

`create-component-hill-cli` is a scaffold package that generates your Vue library structure.

## Usage after publish

```bash
npx create-component-hill-cli my-lib
# or
pnpm create component-hill-cli my-lib
```

Then:

```bash
cd my-lib
pnpm install
pnpm build
```

## Local testing

```bash
node ./bin/create-component-hill-cli.mjs demo-lib
```

## Publish

```bash
pnpm publish --access public
```

If your npm package name is already used, update the `name` field in `package.json` first.
