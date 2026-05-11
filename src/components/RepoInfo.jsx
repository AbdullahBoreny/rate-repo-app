
import { View, StyleSheet } from 'react-native';
import Text from './Text';
const styles = StyleSheet.create({
    repoContainer: {
        display: 'flex',
        flexDirection: 'row',
    },
    repoRatingContainer: {
        display: 'flex',
        justifyContent:'space-between',
        alignItems:'center',
        width:60

    },
});

export const RepoInfo = ({ stars, forks, reviews, rating }) => {
    function transform(number) {
        const floatingNum = number / 1000;

        const second = Math.round(floatingNum * 10) / 10;

        return second + 'k';
    }
    return (
        <View style={styles.repoContainer}>
            <View style={styles.repoRatingContainer}>
                <Text fontWeight='bold'>  stars</Text>
                <Text>  {transform(stars)}</Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text fontWeight='bold'>  forks</Text>
                <Text>  {transform(forks)}</Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text fontWeight='bold'> reviews </Text>
                <Text>  {reviews}</Text>
            </View>
            <View style={styles.repoRatingContainer}>
                <Text fontWeight='bold'> rating </Text>
                <Text> {rating}</Text>
            </View>

        </View>
    );
};