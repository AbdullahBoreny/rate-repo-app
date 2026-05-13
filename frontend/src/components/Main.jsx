import { View } from 'react-native';
import RepositoryList from './RepositoryPage/RepositoryList';
import AppBar from './AppBar/AppBar';


import { Route, Routes, Navigate } from 'react-router-native';

import SignIn from './SignIn';
import RepoView from './RepositoryPage/RepoView';



const Main = () => {
  return (
    <View>
      <AppBar />
      <Routes>
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/" element={<RepositoryList />} />
        <Route path="/sign" element={< SignIn />} />
        <Route path="/repos/:id" element={< RepoView />} />

      </Routes>

    </View>
  );
};

export default Main;