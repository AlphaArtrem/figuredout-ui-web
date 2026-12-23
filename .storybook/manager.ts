import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events"
import { addons } from "storybook/manager-api"
import { isMode, siteThemes, systemMode } from "./theme"

/* Start in the visitor's system mode; the preview starts its `theme` global
 * there too (see preview.tsx), so the two agree before anything is clicked. */
addons.setConfig({ theme: siteThemes[systemMode()] })

/* Follow the Theme toolbar: when the global changes, re-theme the manager
 * chrome as well, so dark mode is the whole site, not only the canvas. */
addons.register("figuredout/site-theme", (api) => {
  const follow = ({ globals }: { globals?: Record<string, unknown> }) => {
    const mode = globals?.theme
    if (isMode(mode)) api.setOptions({ theme: siteThemes[mode] })
  }
  api.on(SET_GLOBALS, follow)
  api.on(GLOBALS_UPDATED, follow)
})
