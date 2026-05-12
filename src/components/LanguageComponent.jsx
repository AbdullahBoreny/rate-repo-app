import { Text, View, } from "react-native";

export const LanguageComponent = ({ language }) => {
    return (
        <View>
            <Text style={{

                backgroundColor: "lightblue",
                padding: 5,
                borderRadius: 4

            }}>
                {language}

            </Text>
        </View>
    );
};
