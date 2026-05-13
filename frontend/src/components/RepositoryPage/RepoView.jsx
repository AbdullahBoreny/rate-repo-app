import { useParams } from 'react-router-native';
import useRepositories from '../../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';
import * as Linking from 'expo-linking';

import { Pressable, Text, View, StyleSheet } from 'react-native';
import { LanguageComponent } from './LanguageComponent';
import theme from '../../theme';
const styles = StyleSheet.create({
    input: {
        fontFamily: theme.fonts.main,

        paddingVertical: 10,
        paddingHorizontal: 14,
        fontWeight: theme.fontWeights.bold,
        borderRadius: 5,
        width: '100%',
        marginBottom: 5,
        backgroundColor: '#048de1',
        color: 'white',
        textAlign: 'center',

        invalid: {
            borderColor: 'red',
        },
    },
});
export default function RepoView() {
    const { id } = useParams();
    const { repositoryNodes, error, loading } = useRepositories();
    if (loading) return <Text>loading</Text>;
    const repo = repositoryNodes.find(node => node.id === id);
    function handleOpen(url) {
        console.log(url);
        Linking.openURL(url);
    }
    return (
        <View >
            <RepositoryItem
                uri={repo.ownerAvatarUrl}
                fullName={repo.fullName}
                description={repo.description}
                language={repo.language}
                stars={repo.stargazersCount}
                forks={repo.forksCount}
                reviews={repo.reviewCount}
                rating={repo.ratingAverage}
            />
            <Pressable style={{ display: 'flex', alignItems: 'center' }} onPress={() => handleOpen(repo.url)}>
                <Text style={styles.input}>Open In Github</Text>
            </Pressable>
            {error && <Text style={{ color: 'red' }}>{error}</Text>}
        </View>


    );
}   