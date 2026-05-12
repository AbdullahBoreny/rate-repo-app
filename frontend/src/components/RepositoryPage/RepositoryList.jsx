import { FlatList, View } from 'react-native';
import RepositoryItem from './RepositoryItem';
import '../AppBar/AppBar';
import { useState, useEffect } from 'react';
import useRepositories from '../hooks/useRepositories';

import '../AppBar/AppBarTab';

const ItemSeparator = () => <View style={{ height: 10 }} />;

const RepositoryList = () => {
    const { repositoryNodes } = useRepositories();
    return (

        <FlatList
            data={repositoryNodes}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({ item }) =>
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
            }
        />


    );
};

export default RepositoryList;