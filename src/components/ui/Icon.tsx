import React from 'react';
import { SymbolView, type AndroidSymbol, type SFSymbol, type SymbolViewProps } from 'expo-symbols';
import { withUniwind } from 'uniwind';

export const ICONS = {
    home: { ios: 'house', android: 'home', web: 'home' },
    'home-filled': { ios: 'house.fill', android: 'home', web: 'home' },
    apps: { ios: 'square.grid.2x2', android: 'apps', web: 'apps' },
    'apps-filled': { ios: 'square.grid.2x2.fill', android: 'apps', web: 'apps' },
    person: { ios: 'person', android: 'person', web: 'person' },
    'person-filled': { ios: 'person.fill', android: 'person', web: 'person' },
    'person-circle': { ios: 'person.circle', android: 'account_circle', web: 'account_circle' },
    sun: { ios: 'sun.max', android: 'light_mode', web: 'light_mode' },
    moon: { ios: 'moon', android: 'dark_mode', web: 'dark_mode' },
    activity: { ios: 'waveform.path.ecg', android: 'monitoring', web: 'monitoring' },
    bookmark: { ios: 'bookmark', android: 'bookmark', web: 'bookmark' },
    support: { ios: 'headphones', android: 'support_agent', web: 'support_agent' },
    'shield-check': { ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' },
    bell: { ios: 'bell', android: 'notifications', web: 'notifications' },
    'credit-card': { ios: 'creditcard', android: 'credit_card', web: 'credit_card' },
    'chevron-left': { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' },
    'chevron-right': { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
    'alert-circle': { ios: 'exclamationmark.circle', android: 'error', web: 'error' },
    refresh: { ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' },
    'cloud-off': { ios: 'icloud.slash', android: 'cloud_off', web: 'cloud_off' },
    document: { ios: 'doc.text', android: 'description', web: 'description' },
    circle: { ios: 'circle.fill', android: 'circle', web: 'circle' },
} as const satisfies Record<string, { ios: SFSymbol; android: AndroidSymbol; web: AndroidSymbol }>;

export const StyledSymbolView = withUniwind(SymbolView, {
    tintColor: {
        fromClassName: 'textClassName',
        styleProperty: 'color',
    },
    style: {
        fromClassName: 'className',
    },
});

export type IconName = keyof typeof ICONS;

export type PlatformSymbolName = {
    ios?: SFSymbol;
    android?: AndroidSymbol;
    web?: AndroidSymbol;
};

export interface IconProps extends Omit<SymbolViewProps, 'name'> {
    name: IconName | PlatformSymbolName;
    color?: SymbolViewProps['tintColor'];
    textClassName?: string;
    className?: string;
}

const resolveIconName = (name: IconName | PlatformSymbolName): SymbolViewProps['name'] => {
    if (typeof name === 'string') {
        return ICONS[name];
    }
    return name;
};

const Icon: React.FC<IconProps> = ({ name, size = 20, color, tintColor, resizeMode = 'scaleAspectFit', ...rest }) => {
    return <StyledSymbolView name={resolveIconName(name)} size={size} tintColor={tintColor ?? color} resizeMode={resizeMode} {...rest} />;
};

export default Icon;
