FROM mcr.microsoft.com/devcontainers/typescript-node:22-bookworm

# [Optional] Uncomment this section to install additional OS packages.
# RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
#     && apt-get -y install --no-install-recommends <your-package-list-here>

# [Optional] Uncomment if you want to install an additional version of node using nvm
ARG EXTRA_NODE_VERSION=24
RUN su node -c "source /usr/local/share/nvm/nvm.sh && nvm install ${EXTRA_NODE_VERSION} && nvm use ${EXTRA_NODE_VERSION} && nvm alias default ${EXTRA_NODE_VERSION}"

# Update pnpm
RUN su node -c "npm install -g pnpm@latest"

# Switch to bash shell
SHELL ["/bin/bash", "-c"]

# Set up git auto-completion
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive && \
  apt-get install git bash-completion -y && \
  apt-get clean && \
  GIT_VERSION=$(git --version | awk '{print $3}') && \
  curl -o ~/git-completion.bash https://raw.githubusercontent.com/git/git/v"$GIT_VERSION"/contrib/completion/git-completion.bash && \
  . ~/git-completion.bash

# Install and setup gh copilot cli
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive && \
  type -p curl >/dev/null || apt-get install curl -y && \
  curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg && \
  chmod go+r /usr/share/keyrings/githubcli-archive-keyring.gpg && \
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | tee /etc/apt/sources.list.d/github-cli.list > /dev/null && \
  apt-get update && \
  apt-get install gh -y && \
  apt-get clean
