### Paths

-   [Readme](../README.md)
-   Docs
    -   [.env setup](ENV.md)
    -   [Placeholders](PLACEHOLDERS.md)
    -   [Discord intents](INTENTS.md)

# Self-hosting guide

## Prerequisites
<svg role="img" width="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Bun</title><path fill="#FBF0DF" d="M11.966 22.566c6.609 0 11.966-4.326 11.966-9.661 0-3.308-2.051-6.23-5.204-7.963-1.283-.713-2.291-1.353-3.13-1.885-1.58-1.004-2.555-1.623-3.632-1.623-1.094 0-2.327.783-3.955 1.816a49.78 49.78 0 0 1-2.808 1.692C2.051 6.675 0 9.597 0 12.905c0 5.335 5.357 9.66 11.966 9.66Zm-1.397-17.83a5.885 5.885 0 0 0 .497-2.403c0-.144.201-.186.229-.028.656 2.775-.9 4.15-2.051 4.61-.124.048-.199-.12-.103-.208a5.748 5.748 0 0 0 1.428-1.971Zm2.052-.102a5.795 5.795 0 0 0-.78-2.3v-.015c-.068-.123.086-.263.185-.172 1.956 2.105 1.303 4.055.554 5.037-.082.102-.229-.003-.188-.126a5.837 5.837 0 0 0 .229-2.424Zm1.771-.559a5.708 5.708 0 0 0-1.607-1.801V2.26c-.112-.085-.024-.274.113-.218 2.588 1.084 2.766 3.171 2.452 4.395a.116.116 0 0 1-.048.071.11.11 0 0 1-.153-.026.118.118 0 0 1-.022-.083 5.864 5.864 0 0 0-.735-2.324Zm-5.072.559c-.616.544-1.279.758-2.058.997-.116 0-.194-.078-.155-.18 1.747-.907 2.369-1.645 2.99-2.771 0 0 .155-.117.188.085 0 .303-.348 1.325-.965 1.869Zm4.931 11.205a2.949 2.949 0 0 1-.935 1.549 2.16 2.16 0 0 1-1.282.618 2.167 2.167 0 0 1-1.323-.618 2.95 2.95 0 0 1-.923-1.549.243.243 0 0 1 .064-.197.23.23 0 0 1 .192-.069h3.954a.226.226 0 0 1 .19.07.239.239 0 0 1 .063.196Zm-5.443-2.17a1.85 1.85 0 0 1-2.377-.244 1.969 1.969 0 0 1-.233-2.44c.207-.318.502-.565.846-.711a1.84 1.84 0 0 1 1.089-.11c.365.075.701.26.964.53.264.27.443.616.515.99a1.98 1.98 0 0 1-.108 1.118 1.923 1.923 0 0 1-.696.866Zm8.471.005a1.849 1.849 0 0 1-2.374-.252 1.956 1.956 0 0 1-.546-1.362c0-.383.11-.758.319-1.076.207-.318.502-.566.847-.711a1.84 1.84 0 0 1 1.09-.108c.366.076.702.261.965.533s.44.617.512.993a1.98 1.98 0 0 1-.113 1.118 1.922 1.922 0 0 1-.7.865Z"/></svg>
<svg role="img" width="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>MariaDB</title><path fill="#003545" d="M23.157 4.412c-.676.284-.79.31-1.673.372-.65.045-.757.057-1.212.209-.75.246-1.395.75-2.02 1.59-.296.398-1.249 1.913-1.249 1.988 0 .057-.65.998-.915 1.32-.574.713-1.08 1.079-2.14 1.59-.77.36-1.224.524-4.102 1.477-1.073.353-2.133.738-2.367.864-.852.449-1.515 1.036-2.203 1.938-1.003 1.32-.972 1.313-3.042.947a12.264 12.264 0 00-.675-.063c-.644-.05-1.023.044-1.332.334L0 17.193l.177.088c.094.05.353.234.561.398.215.17.461.347.55.391.088.044.17.088.183.101.012.013-.089.17-.228.353-.435.581-.593.871-.574 1.048.019.164.032.17.43.17.517-.006.826-.056 1.261-.208.65-.233 2.058-.94 2.784-1.4.776-.5 1.717-.998 1.956-1.042.082-.02.354-.07.594-.114.58-.107 1.464-.095 2.587.05.108.013.373.045.6.064.227.025.43.057.454.076.026.012.474.037.998.056.934.026 1.104.007 1.3-.189.126-.133.385-.631.498-.985.209-.643.417-.921.366-.492-.113.966-.322 1.692-.713 2.411-.259.499-.663 1.092-.934 1.395-.322.347-.315.36.088.315.619-.063 1.471-.397 2.096-.82.827-.562 1.647-1.691 2.19-3.03.107-.27.22-.22.183.083-.013.094-.038.315-.057.498l-.031.328.353-.202c.833-.48 1.414-1.262 2.127-2.884.227-.518.877-2.922 1.073-3.976a9.64 9.64 0 01.271-1.042c.127-.429.196-.555.48-.858.183-.19.625-.555.978-.808.72-.505.953-.75 1.187-1.205.208-.417.284-1.13.132-1.357-.132-.202-.284-.196-.763.006Z"/></svg>
<svg role="img" width="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Discord</title><path fill="#5865F2" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>
<svg role="img" width="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Docker</title><path fill="#2496ED" d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"/></svg>

- Bun
    - v1.5.0 or newer
-   MySQL or MariaDB
-   A Discord bot application, see [.env setup](ENV.md)
-   **Optional**: Docker + Docker Compose, for the [container deployment](#docker-compose)
-   **Optional**: yt-dlp, for music functionality (off by default: `DISABLE_MUSIC=true`)

## 1. Create the database

KaikiBot stores data using MySQL/MariaDB. Prisma migrations create the **tables**, but the database itself has to exist **before** the first migration.

Log into the database server as an administrator (`sudo mariadb`, or `sudo mysql`) and run:

    CREATE DATABASE kaikidb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    CREATE USER 'kaikibot'@'localhost' IDENTIFIED BY 'your_Password';
    GRANT ALL PRIVILEGES ON kaikidb.* TO 'kaikibot'@'localhost';
    FLUSH PRIVILEGES;

-   `utf8mb4` is required to store emoji, nicknames and other text correctly.
-   `GRANT ALL PRIVILEGES ON kaikidb.*` is enough for both the migrations and normal operation, and keeps the bot's user scoped to its own database.

Prisma will create the database for you only if the configured user has the server-wide `CREATE` privilege. Creating it explicitly, as above, is preferable as it avoids handing the bot's user more privileges than it needs.

Point the bot at the database in `.env` (see [.env setup](ENV.md)):

    DATABASE_URL="mysql://kaikibot:your_Password@localhost:3306/kaikidb"


## 2. Clone, install, build

    git clone https://github.com/cataclym/KaikiBot.git && cd KaikiBot

### 2.1. Configure .env

    cp .env.example .env

Fill it in, following [.env setup](ENV.md), and set `NODE_ENV=production` for a production deployment.

### 2.2. Install and build
    bun ci
    bun run build

`bun run build` generates the Prisma client and compiles TypeScript.

## 3. Apply the migrations

The tables are created by Prisma migrations — never by hand. The production command is:

    bunx prisma migrate deploy

It applies every migration that has not been applied yet, in order, non-interactively, and is safe to re-run. Check where you stand at any time with:

    bunx prisma migrate status

`bun run build` already runs `prisma migrate deploy` for you, **but only when it can see `NODE_ENV=production`**, and it reads that from the shell environment, not from `.env` (the check in the build script is a bare `node -e`, and Node does not load `.env` by itself). So either export it:

    NODE_ENV=production bun run build

or build and migrate as two separate steps, which is what you want if you build somewhere without database access, such as CI:

    bun run build
    bun prisma migrate deploy

Never run `prisma migrate dev` or `prisma db push` against a production database — they are development tools and can reset the database, dropping all data.

## 4. Run the bot

    bun start

### A production deployment should run as a service.

Example systemd unit — adjust the paths
Point `ExecStart` at the `bun` binary directly (`which bun`): 
Often found in home folder ex: `/home/user/.bun/bin/bun` or in `/usr/bin/bun`. Also adjust `WorkingDirectory` to point at the bot folder

Create and edit file with `nano /etc/systemd/system/kaikibot.service`

    [Unit]
    Description=KaikiBot
    After=network-online.target mariadb.service
    Wants=network-online.target

    [Service]
    User=kaikibot
    WorkingDirectory=/opt/KaikiBot
    Environment=NODE_ENV=production
    ExecStart=/usr/bin/bun run start
    Restart=on-failure
    RestartSec=10

    [Install]
    WantedBy=multi-user.target

Save with `ctrl+o`

Exit with `ctrl+x`

Commands

    sudo systemctl daemon-reload
    sudo systemctl enable --now kaikibot
    sudo journalctl -u kaikibot -f

# Docker Compose

`docker-compose.yml` runs MariaDB and the bot together. The MariaDB image creates the database and the user on its **first** start from the `MYSQL_*` values in `.env`, so no manual database setup is needed here:

    MYSQL_ROOT_PASSWORD=your_Root_Password
    MYSQL_DATABASE=kaikidb
    MYSQL_USER=kaikibot
    MYSQL_PASSWORD=your_Password

Inside the Compose network the bot reaches the database over the service name, not `localhost`:

    DATABASE_URL="mysql://kaikibot:your_Password@db:3306/kaikidb"

Then:

    docker compose up -d --build
    docker compose logs -f kaikibot

-   The container applies migrations itself: the Dockerfile's start command is `npx prisma migrate deploy && node dist/index.js --color`.
-   The `MYSQL_*` values are only read while the database volume is being initialized. Changing them later has no effect until the volume is recreated with `docker compose down -v` — which **deletes all data**, or until you change the password in MariaDB directly.
-   MariaDB is published on host port 3307 (`3307:3306`), so anything connecting from outside the Compose network — for example a bot running natively against the Compose database — uses `localhost:3307`, not 3306. Only the bot container itself uses `db:3306`.
-   `depends_on` waits for the database container to start, not for MariaDB to be ready to accept connections. On a very first boot the bot can therefore hit a connection error, exit, and be restarted by `restart: unless-stopped` until the database is up.

# Updating

    git pull
    NODE_ENV=production bun run build
    sudo systemctl restart kaikibot

With Docker: `git pull && docker compose up -d --build`.

# Troubleshooting

-   `P1010: User ... was denied access on the database ...` — the database does not exist, the name in `DATABASE_URL` is wrong, or the user lacks privileges on it. See [step 1](#1-create-the-database).
-   `P1001: Can't reach database server` — the database is not running, or the host/port is wrong. Inside Docker Compose the host is `db` and the port `3306`; from the host machine the Compose MariaDB is on `localhost:3307`.
-   `P3009: migrate found failed migrations in the target database` — a migration did not finish. Inspect the `_prisma_migrations` table, fix the cause, then clear it with `npx prisma migrate resolve --rolled-back <migration_name>`, or `--applied <migration_name>` if it did in fact complete.

Having issues? Come join us on Discord

<a href="https://discord.kaikibot.xyz">
    <img src="https://discord.com/api/guilds/794671071886049280/embed.png?style=banner3" title="Discord Server" alt="Kaiki invite link">
</a>

---

# Inviting your bot

First make sure you have created a bot application. Learn how to [here](ENV.md).

You can use the following link to invite your bot: Replace `YOUR_BOT_ID_HERE` with your bot id/client id.

https://discord.com/oauth2/authorize?client_id=YOUR_BOT_ID_HERE&scope=bot
