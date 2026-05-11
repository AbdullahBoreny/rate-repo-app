import Main from './src/components/Main';
import RepositoryList from './src/components/RepositoryList ';
import { StatusBar } from 'expo-status-bar';
import { NativeRouter } from 'react-router-native';


const App = () => {
  return (
    <>
      <StatusBar style="light" />

      <NativeRouter>
        <Main />
      </NativeRouter>

    </>
  );
};

export default App;