import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

const styles = StyleSheet.create({
    text: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes
    },
    blueText: {
        color: 'blue',
    },
    bigText: {
        fontSize: 24,
        fontWeight: '700',
    },
});

export default function RepositoryItem(props) {
    return (


        <View >
            <Text style={styles.text.fontSize} >fullname: {props.fullName}</Text>
            <Text style={styles.blueText} >description: {props.description}</Text>
            <Text >language: {props.language}</Text>
            <Text >stargazersCount: {props.stars}</Text>
            <Text >forksCount: {props.forks}</Text>
            <Text >reviewCount: {props.reviews}</Text>
            <Text >rating: {props.rating}</Text>
        </View>

    );
}