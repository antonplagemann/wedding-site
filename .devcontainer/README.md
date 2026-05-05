# Dev Container

## General

This container can be used with the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension. All following instructions are written for use on Windows.

## Important note

This dev container operates on its own named volume in docker. This means your local files will never be changed, all changes are only visible inside the container. The volume is persistent which means it will survive a container rebuild.

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running. Check with `docker version`.
- At least OpenSSH version `8.9p1` installed. Check with `ssh -V`. If not, download and install [here](https://github.com/PowerShell/Win32-OpenSSH/releases).
- The OpenSSH `ssh-agent` process starting automatically on system start.

  ```ps
  # Make sure you're running as an Administrator
  Set-Service ssh-agent -StartupType Automatic
  Start-Service ssh-agent
  Get-Service ssh-agent
  ```

- A generated ssh key, preferably generated with a security key. If you already have a key, make sure it's added using `ssh-add C:\path\to\key`. You can use the following commands to generate a new ssh key. In these commands, replace `<SSH_KEY_PATH>` with the desired path to your ssh key, e.g. `C:\Users\<USERNAME>\.ssh\fido-key.ed25519-sk`.

  ```bash
  # Generate a new ssh key using a security key (preferred)
  ssh-keygen -t ed25519-sk -f <SSH_KEY_PATH> -O resident -O verify-required
  # Generate a new ssh key WITHOUT using a security key
  ssh-keygen -t ed25519 -f <SSH_KEY_PATH>
  # Make sure to add this key on github.com as authentication **and** signing key
  ```

- The following git config values. Replace `<SSH_KEY_PATH>` with the path to your ssh key, e.g. `C:\Users\<USERNAME>\.ssh\fido-key.ed25519-sk.pub`. Replace `Your Name` and `your.email@example.com` with your name and email.

  ```ps
  $keyContent = Get-Content -Path "<SSH_KEY_PATH>.pub" -Raw  # The .pub extension is important! Don't use the private key!
  git config --global user.signingkey "key::$keyContent"
  git config --global gpg.format ssh
  git config --global commit.gpgsign true
  git config --global user.name "Your Name"
  git config --global user.email "your.email@example.com"
  ```

## Instructions

1. Clone repo locally.
2. Open repo in VS Code and install the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension.
3. Click on `Reopen in container` or press F1 and choose `Dev Containers: Reopen in Container`.
4. Install Docker if prompted
5. Create `.env` files for frontend & backend (use `.env.example`)
6. Run `pnpm migration:up -w backend` to initialize the migrations

## Troubleshooting

### Issues with authentication

Check if you can authenticate to GitHub using your ssh key: `ssh -T git@github.com`. You should see a message like

```bash
> Hi USERNAME! You've successfully authenticated, but GitHub does not
> provide shell access.
```

If not, check if your ssh key is registered to the agent using `ssh-add -l`. If not use `ssh-add C:\path\to\key` to add it.
