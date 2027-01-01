# Composure commands. Run `make` to list them. Needs Node 22 or later and nothing installed.
#
# The test vault is always the main checkout's, the one Obsidian knows, so these work from a git worktree too.
# PLUGIN=<folder> takes the companion plugin from elsewhere than beside the main checkout;
# COMPOSURE_VAULT=<folder> installs into a copy of the vault.

MAIN := $(shell dirname "$$(git rev-parse --path-format=absolute --git-common-dir)")
PLUGIN ?= $(MAIN)/../composure-companion
export COMPOSURE_VAULT ?= $(MAIN)/composure-test-vault
branch = $$(git -C "$(1)" branch --show-current | grep . || git -C "$(1)" rev-parse --short HEAD)
need-version = @[ -n "$(VERSION)" ] || { echo "Say which version: make $@ VERSION=1.2.3" >&2; exit 2; }

.DEFAULT_GOAL := help
.PHONY: help run build test check install install-theme install-plugin install-patchwork bump release-notes

help: ## List the commands
	@awk 'BEGIN {FS = ":.*## "} /^[a-z-]+:.*## / {printf "  make %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

run: install ## Install the theme and the plugin in the test vault and open it, or reload it
	@node scripts/open-vault.mjs

build: ## Build theme.css from src/
	@node scripts/build.mjs

test: ## Run the tests
	@node --test "test/*.test.mjs"

check: ## Everything CI runs: theme.css is up to date, then the tests
	@node scripts/build.mjs --check
	@$(MAKE) --no-print-directory test

install: install-theme install-plugin ## Build the theme and the plugin into the test vault

install-theme: build ## Build the theme into the test vault
	@echo "Theme: $(call branch,.)"
	@node scripts/install-to-vault.mjs

install-plugin: ## Build the companion plugin into the test vault, if it is checked out
	@if [ ! -f "$(PLUGIN)/package.json" ]; then \
		echo "Plugin: not found at $(PLUGIN), left out"; exit 0; \
	fi; \
	echo "Plugin: $(call branch,$(PLUGIN))"; \
	if [ -f "$(PLUGIN)/Makefile" ]; then \
		$(MAKE) --no-print-directory -C "$(PLUGIN)" install; \
	else : "a plugin branch from before its Makefile"; \
		cd "$(PLUGIN)" && { [ -d node_modules ] || npm ci; } && npm run --silent vault; \
	fi

install-patchwork: ## Download the latest Patchwork release into the test vault (network)
	@node scripts/install-patchwork.mjs "$(COMPOSURE_VAULT)"

bump: ## Set the version everywhere and rebuild: make bump VERSION=1.2.3
	$(need-version)
	@node scripts/version.mjs "$(VERSION)"

release-notes: ## Print a version's release notes: make release-notes VERSION=1.2.3
	$(need-version)
	@node scripts/release-notes.mjs "$(VERSION)"
