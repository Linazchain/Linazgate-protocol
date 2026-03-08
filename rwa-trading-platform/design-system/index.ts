import { colors } from './tokens/colors';
import { gradients } from './tokens/gradients';
import { borders } from './tokens/borders';
import { typeScale } from './typography/type-scale';
import { fontFamilies } from './typography/font-family';
import { letterSpacing } from './typography/letter-spacing';
import { spacing } from './spacing/scale';
import { containers } from './spacing/containers';
import { safeAreas } from './spacing/safe-areas';
import { breakpoints } from './breakpoints';
import { shadows } from './shadows/elevation';
import { glows } from './shadows/glows';
import { transitions } from './animations/transitions';
import { pageTransitions } from './animations/page-transitions';

export const ds = {
  tokens: { colors, gradients, borders },
  typography: { typeScale, fontFamilies, letterSpacing },
  spacing: { ...spacing, containers, safeAreas },
  breakpoints,
  shadows: { ...shadows, glows },
  animations: { transitions, pageTransitions },
};

export default ds;
