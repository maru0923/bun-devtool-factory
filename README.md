# bun-devtool-factory

A Bun + TypeScript template CLI for generating engineer-focused CLI tools.

It is designed to be published as `create-devtool`, so users can scaffold a new CLI with:

```bash
bun create devtool my-cli
```

You can also run the generated binary directly:

```bash
devtool init my-cli
```

## Installation

Install dependencies:

```bash
bun install
```

After publishing to npm, use it with:

```bash
bun create devtool my-cli
```

Or install globally:

```bash
bun add -g create-devtool
devtool init my-cli
```

## Usage

Create a new CLI project:

```bash
bun run dev -- init my-cli
```

Overwrite an existing directory:

```bash
bun run dev -- init my-cli --force
```

The package manager defaults to Bun:

```bash
bun run dev -- init my-cli --package-manager bun
```

After generation, the CLI prints:

```bash
cd my-cli
bun install
bun run dev
bun run build
```

## Generated Project

Each generated CLI includes:

```text
src/index.ts
src/commands/hello.ts
src/utils/logger.ts
test/index.test.ts
package.json
tsconfig.json
README.md
.gitignore
.github/workflows/ci.yml
```

The generated starter uses Bun, TypeScript, Commander, Biome, `bun test`, GitHub Actions, README documentation, and an MIT License.

## Development

Run the factory CLI during development:

```bash
bun run dev -- init my-cli
```

Run tests and linting:

```bash
bun run test
bun run lint
```

Format the codebase:

```bash
bun run format
```

## Build

Bundle the CLI:

```bash
bun run build
```

The bundled entrypoint is emitted to `dist/index.js`.

## Single Binary

Create a standalone executable with `bun build --compile`:

```bash
bun run compile
```

The executable is emitted to `dist/devtool`.

## Publishing to npm

1. Confirm the package name is `create-devtool` in `package.json`.
2. Run `bun run test`, `bun run lint`, and `bun run build`.
3. Log in with `npm login`.
4. Publish with `npm publish --access public`.

Once published, `bun create devtool <name>` resolves to the `create-devtool` package.
