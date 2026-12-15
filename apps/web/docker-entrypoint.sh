#!/bin/sh
set -e

# Executed automatically by the official nginx image entrypoint through /docker-entrypoint.d/*.sh before nginx starts.
# Generate runtime config.js from environment variables. Unset values stay empty so the page can fall back to
# values baked at build time, then to the built-in defaults. Each analytics provider has an independent variable.

# GA4 and Baidu IDs contain only letters, numbers, and hyphens. Remove other characters
# so quotes and similar values cannot break the JavaScript strings in config.js as a defense-in-depth measure.
sanitize_id() {
    printf '%s' "$1" | tr -cd 'A-Za-z0-9-'
}

# Escape arbitrary text for a JSON string. The result is written with printf, not an unquoted heredoc,
# so quotes, backticks and command substitutions in the value are not executed by the shell.
json_escape() {
    printf '%s' "$1" | awk '
        BEGIN { ORS = "" }
        {
            gsub(/\\/, "\\\\\\\\")
            gsub(/"/, "\\\"")
            gsub(/\t/, "\\t")
            gsub(/\r/, "")
            if (NR > 1) printf "\\n"
            printf "%s", $0
        }
    '
}

# Leave the file produced at build time in place when the container has none of these variables.
# Do not exit: nginx sources some entrypoint scripts, and exit would stop the container from starting.
if [ -n "${ANALYTICS_GA4_ID-}" ] || [ -n "${ANALYTICS_BAIDU_ID-}" ] || [ -n "${APP_TITLE-${VITE_APP_TITLE-}}" ] || [ -n "${APP_DESCRIPTION-${VITE_APP_DESCRIPTION-}}" ] || [ -n "${APP_ICON-${VITE_APP_ICON-}}" ] || [ -n "${APP_LOGO-${VITE_APP_LOGO-}}" ] || [ -n "${CHANNEL_SPONSOR_TITLE-${VITE_CHANNEL_SPONSOR_TITLE-}}" ] || [ -n "${CHANNEL_SPONSORS-${VITE_CHANNEL_SPONSORS-}}" ]; then
    GA4_ID=$(sanitize_id "${ANALYTICS_GA4_ID:-}")
    BAIDU_ID=$(sanitize_id "${ANALYTICS_BAIDU_ID:-}")
    TITLE=$(json_escape "${APP_TITLE-${VITE_APP_TITLE-}}")
    DESCRIPTION=$(json_escape "${APP_DESCRIPTION-${VITE_APP_DESCRIPTION-}}")
    ICON=$(json_escape "${APP_ICON-${VITE_APP_ICON-}}")
    LOGO=$(json_escape "${APP_LOGO-${VITE_APP_LOGO-}}")
    SPONSOR_TITLE=$(json_escape "${CHANNEL_SPONSOR_TITLE-${VITE_CHANNEL_SPONSOR_TITLE-}}")
    SPONSORS=$(json_escape "${CHANNEL_SPONSORS-${VITE_CHANNEL_SPONSORS-}}")

    {
        printf '%s\n' 'window.__RUNTIME_CONFIG__ = {'
        printf '  ANALYTICS_GA4_ID: "%s",\n' "$GA4_ID"
        printf '  ANALYTICS_BAIDU_ID: "%s",\n' "$BAIDU_ID"
        printf '  APP_TITLE: "%s",\n' "$TITLE"
        printf '  APP_DESCRIPTION: "%s",\n' "$DESCRIPTION"
        printf '  APP_ICON: "%s",\n' "$ICON"
        printf '  APP_LOGO: "%s",\n' "$LOGO"
        printf '  CHANNEL_SPONSOR_TITLE: "%s",\n' "$SPONSOR_TITLE"
        printf '  CHANNEL_SPONSORS: "%s"\n' "$SPONSORS"
        printf '%s\n' '};'
    } > /usr/share/nginx/html/config.js
fi
