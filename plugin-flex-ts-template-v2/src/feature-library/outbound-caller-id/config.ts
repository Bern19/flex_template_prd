import { getFeatureFlags } from '../../utils/configuration';
import type { OutboundCallerIdConfig } from './types/ServiceConfiguration';

export const isFeatureEnabled = (): boolean => {
  return getFeatureFlags()?.features?.outbound_caller_id?.enabled || false;
};

export const getConfig = (): OutboundCallerIdConfig | null => {
  const config = getFeatureFlags()?.features?.outbound_caller_id;

  if (!config?.enabled) return null;

  return {
    enabled: config.enabled,
    default_caller_id: config.default_caller_id,
    sip_address: config.sip_address,
    sip_config: config.sip_config,
    business_unit_caller_ids: config.business_unit_caller_ids,
    business_unit_caller_ids_url: config.business_unit_caller_ids_url,
    carrier_prefixes: config.carrier_prefixes,
    number_types: config.number_types,
    custom_css_url: config.custom_css_url,
  };
};

export const getCustomCssUrl = (): string | undefined => {
  const url = getConfig()?.custom_css_url;
  return url || undefined;
};
