import { loadCSS } from '@twilio/flex-plugin';

import { FlexEvent } from '../../../../types/feature-loader';
import { getCustomCssUrl } from '../../config';

export const eventName = FlexEvent.pluginsInitialized;
export const eventHook = function loadOutboundCallerIdCss() {
  const customCssUrl = getCustomCssUrl();
  if (customCssUrl) {
    loadCSS(customCssUrl);
  }
};
