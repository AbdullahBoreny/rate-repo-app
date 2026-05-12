import { Text as NativeText, StyleSheet } from 'react-native';

import theme from '../theme';

const styles = StyleSheet.create({
    text: {
        color: theme.colors.textPrimary,
        fontSize: theme.fontSizes.body,
        fontFamily: theme.fonts.main,
        fontWeight: theme.fontWeights.normal,
    },
    buttonColor: {
        color: theme.colors.buttonPrimary
    },
    language: {
        color: 'white',
        backgroundColor: 'blue',
        width: '50px'
    },

    colorTextSecondary: {
        color: theme.colors.textSecondary,
    },
    colorPrimary: {
        color: theme.colors.primary,
    },
    fontSizeSubheading: {
        fontSize: theme.fontSizes.subheading,
    },
    fontSizeBody: {
        maxWidth:350,
        fontSize: theme.fontSizes.body,
    },
    fontWeightBold: {
        fontWeight: theme.fontWeights.bold,
    },
});
const Text = ({ language, color, fontSize, button, fontWeight, style, ...props }) => {
    const textStyle = [
        styles.text,
        language && styles.language,
        color === 'buttonPrimary' && styles.buttonColor,
        color === 'textSecondary' && styles.colorTextSecondary,
        color === 'primary' && styles.colorPrimary,
        fontSize === 'subheading' && styles.fontSizeSubheading,
        fontSize === 'body' && styles.fontSizeBody,
        fontWeight === 'bold' && styles.fontWeightBold,
    ];

    return <NativeText style={textStyle} {...props} />;
};

export default Text;