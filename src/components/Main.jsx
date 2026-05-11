import { Text, StyleSheet, View, Pressable } from 'react-native';
import RepositoryList from './RepositoryList ';
import AppBar from './AppBar';
import { Link } from 'react-router-native';

import { Route, Routes, Navigate } from 'react-router-native';

import SignIn from './SignIn';
import Home from './Home';



const Main = () => {
  return (
    <View>
      <AppBar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/" element={<RepositoryList />} />
        <Route path="/sign" element={< SignIn />} />

      </Routes>

    </View>
  );
};

export default Main;