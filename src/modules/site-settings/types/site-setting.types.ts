export type SiteSettingValueType =
  'text' | 'textarea' | 'number' | 'boolean' | 'url' | 'image_url' | 'json';

export type PublicSiteSetting = {
  key: string;
  group: string;
  value: string;
  valueType: SiteSettingValueType;
};
