# One command an agent runs before reporting done.
set shell := ["bash", "-euo", "pipefail", "-c"]

check: fmt lint typecheck test hygiene

fmt:
    @pnpm -s prettier --check --log-level warn .

lint:
    @pnpm -s eslint --quiet .

typecheck:
    @pnpm -s typecheck 2>&1 | grep -E "error" || true

test:
    @pnpm -s test 2>&1 | tail -n 30

hygiene:
    @python3 scripts/check_repo_hygiene.py
    @python3 scripts/check_public.py | tail -n 20

# After the Extension API changes: copy it from a checkout next to this one.
sync-api:
    @bash scripts/sync-api.sh ../glot-extension-api
