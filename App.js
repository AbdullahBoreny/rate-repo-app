import Main from './src/components/Main';
import RepositoryList from './src/components/RepositoryList ';
import { StatusBar } from 'expo-status-bar';

const App = () => {
  return (
    <>
      <StatusBar style="light" />
      <Main />

    </>
  );
};

export default App;