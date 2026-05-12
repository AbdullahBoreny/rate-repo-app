import { Text, View, } from "react-native";
import theme from "../../theme";

export const LanguageComponent = ({ language }) => {
    return (
        <View>
            <Text style={{
                fontSize: theme.fontSizes.subheading,
                fontFamily: theme.fonts.main,
                alignSelf: 'flex-start',
                color: 'white',
                backgroundColor: "#4d01ff",
                padding: 5,
                borderRadius: 4

            }}>
                {language}

            </Text>
        </View>
    );
};
