
import { View, StyleSheet } from 'react-native';
import Text from '../Text';
const styles = StyleSheet.create({
    repoInfoContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems:'center',
        justifyContent:'space-evenly'
    },
    repoRatingContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: 60,
        paddingTop:10

    },
});

export const RepoInfo = ({ stars, forks, reviews, rating }) => {
    function transform(number) {
        const floatingNum = number / 1000;

        const second = Math.round(floatingNum * 10) / 10;

        return second + 'k';
    }
    return (
        <View style={styles.repoInfoContainer}>
            <View style={styles.repoRatingContainer}>
                <Text>  {transform(stars)}</Text>
                <Text fontWeight='bold'>  Stars</Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text>  {transform(forks)}</Text>
                <Text fontWeight='bold'>  Forks</Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text>  {reviews}</Text>
                <Text fontWeight='bold'> Reviews </Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text> {rating}</Text>
                <Text fontWeight='bold'> Rating </Text>
            </View>

        </View>
    );
};