import { Text, View, } from "react-native";

export const LanguageComponent = ({ language }) => {
    return (
        <View>
            <Text style={{

                backgroundColor: "lightblue",
                maxWidth: 100,
                padding: 5,
                textAlign: "center",
                borderRadius: 4

            }}>
                {language}

            </Text>
        </View>
    );
};
