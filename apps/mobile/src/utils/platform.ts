import { Platform } from 'react-native';

import type { PlatformKind } from '@/types';

export function getPlatformKind(): PlatformKind {
  switch (Platform.OS) {
    case 'ios':
      return 'ios';
    case 'android':
      return 'android';
    case 'web':
      return 'web';
    default:
      return 'unknown';
  }
}
