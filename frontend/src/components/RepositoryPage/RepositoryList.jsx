import { FlatList, View, Pressable } from 'react-native';
import RepositoryItem from './RepositoryItem';
import { Text } from 'react-native';
import useRepositories from '../../hooks/useRepositories';
import { useNavigate } from 'react-router-native';

const ItemSeparator = () => <View style={{ height: 10 }} />;

const RepositoryList = () => {
    const { repositoryNodes, error, loading } = useRepositories();
    const navigate = useNavigate();
    if (loading) return <Text>loading</Text>;

    return (
        <FlatList
            data={repositoryNodes}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({ item }) => (
                <Pressable onPress={() => navigate(`/repos/${item.id}`)}>
                    <RepositoryItem
                        uri={item.ownerAvatarUrl}
                        fullName={item.fullName}
                        description={item.description}
                        language={item.language}
                        stars={item.stargazersCount}
                        forks={item.forksCount}
                        reviews={item.reviewCount}
                        rating={item.ratingAverage}
                    />
                </Pressable>
            )}
        />
    );
};

export default RepositoryList;