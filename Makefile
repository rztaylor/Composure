# Try the theme and the companion plugin in the test vault, from whatever branches are checked out.
#
#   make run       build and install both, then open the vault (reloading it if it was open)
#   make install   build and install both
#
# The vault is always the main checkout's, the one Obsidian knows, so this works from a git worktree too.
# The plugin is taken from PLUGIN (default: composure-companion beside the main checkout) and left out
# if it is not there.

MAIN := $(shell dirname "$$(git rev-parse --path-format=absolute --git-common-dir)")
PLUGIN ?= $(MAIN)/../composure-companion
export COMPOSURE_VAULT := $(MAIN)/composure-test-vault
branch = $$(git -C "$(1)" branch --show-current | grep . || git -C "$(1)" rev-parse --short HEAD)

.PHONY: run install theme plugin

run: install
	@node scripts/open-vault.mjs

install: theme plugin

theme:
	@echo "Theme: $(call branch,.)"
	@npm run --silent vault

plugin:
	@if [ -f "$(PLUGIN)/package.json" ]; then \
		echo "Plugin: $(call branch,$(PLUGIN))"; \
		cd "$(PLUGIN)" && { [ -d node_modules ] || npm ci; } && npm run --silent vault; \
	else \
		echo "Plugin: not found at $(PLUGIN), left out"; \
	fi
