# TypeScript Project Setup

## Step 1: Initialize Project

```bash
npm init -y
```

### Why?

* Creates `package.json`
* Stores project metadata and dependencies
* Required before installing packages

---

## Step 2: Install TypeScript

```bash
npm i typescript
```

### Why?

* Installs the TypeScript compiler
* Allows writing `.ts` files
* Converts TypeScript into JavaScript

---

## Step 3: Create TypeScript Configuration

```bash
npx tsc --init
```

### Why?

* Creates `tsconfig.json`
* Controls how TypeScript compiles code
* Defines project settings

---

## Step 4: Configure Source and Output Folders

Open `tsconfig.json` and uncomment:

```json
"rootDir": "./src",
"outDir": "./dist",
```

### Why?

* `rootDir` → Folder containing TypeScript source files
* `outDir` → Folder where compiled JavaScript files are generated

### Project Structure

```text
project/
│
├── src/
│   └── index.ts
│
├── dist/
│   └── index.js
│
├── package.json
└── tsconfig.json
```

---

## Compile TypeScript

```bash
npx tsc
```

### Why?

* Converts `.ts` files into `.js` files
* Outputs compiled code to the `dist` folder


## Step 4: Install

* npm i pg @types/pg

## Step 5: in package.json change this line as 

*    "test": "echo \"Error: no test specified\" && exit 1"

*    to     "dev": "tsc -b && node ./dist/index.js"

* now run -> npm run dev