import { createVuetify } from "vuetify";
import * as labs from "vuetify/labs/components";
import theme from "./theme";
import defaults from "./defaults";

export default createVuetify({
  components: {
    ...labs,
  },
  theme,
  defaults,
});
