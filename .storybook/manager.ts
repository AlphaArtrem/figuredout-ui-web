import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "FiguredOut UI",
    brandUrl: "https://github.com/AlphaArtrem/figuredout-ui-web",
    brandTarget: "_blank",
  }),
})
