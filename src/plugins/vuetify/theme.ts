import type { VuetifyOptions } from "vuetify";
import { GLOBAL_COLORS } from "@/global";

const theme: VuetifyOptions["theme"] = {
  defaultTheme: "light",
  themes: {
    light: {
      dark: false,
      variables: {
        "border-color": "#E5EAEF",
        "border-opacity": 1,
        "disabled-opacity": 1,
        "placeholder-opacity": 0.3,
      },
      colors: {
        primary: GLOBAL_COLORS.primary,
        secondary: GLOBAL_COLORS.secondary,
        info: GLOBAL_COLORS.info,
        success: "#1EC276",
        accent: "#FFAB91",
        warning: GLOBAL_COLORS.warning,
        error: GLOBAL_COLORS.error,
        muted: "#5a6a85",
        lightprimary: GLOBAL_COLORS.lightprimary,
        lightsecondary: GLOBAL_COLORS.lightsecondary,
        lightsuccess: "#E6FFFA",
        lighterror: "#FDEDE8",
        lightwarning: GLOBAL_COLORS.lightwarning,
        textPrimary: GLOBAL_COLORS.textPrimary,
        textSecondary: "#2A3547",
        inputBorder: "#CDDAE2",
        disabledBorder: "#edf2fb",
        disabledBg: "#f5f5f5",
        containerBg: "#ffffff",
        hoverColor: "#f6f9fc",
        surface: "#fff",
        "on-surface-variant": "#fff",
        grey: "#7A7A7A",
        greylight: "#B5B5B5",
        grey100: "#F2F6FA",
        grey200: "#EAEFF4",
        greyBg: "#FAFBFC",
        darkBg: GLOBAL_COLORS.darkBg,
      },
    },
  },
};

export default theme;
