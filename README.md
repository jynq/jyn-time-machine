# Website time machine

**English** | [Polski](README.pl.md)

The same bakery website as it would look in 1998, 2008, 2013 and today. Content and prices stay the same, only the design changes.

**Live:** https://time-machine.jyn.com.pl

## Installation

Requires Node.js 24.

```bash
git clone https://github.com/jynq/jyn-time-machine.git
cd jyn-time-machine
npm install
npm run dev
```

## Checks and build

```bash
npm run lint
npm test
npm run build
```

Every push to `main` publishes the page.
