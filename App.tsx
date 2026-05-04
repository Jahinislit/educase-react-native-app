


import React, {useEffect} from 'react';
import {Provider, useDispatch, useSelector} from 'react-redux';
import {AppState} from 'react-native';
import {store, RootState} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import {loadData, saveData} from './src/utils/storage';
import {setFullState, loadPosts} from './src/store/postSlice';
import {AppDispatch} from './src/store';


const AppContent = () => {
  
  const dispatch = useDispatch<AppDispatch>();
  const postsState = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    const init = async () => {
      const saved = await loadData('posts_state');

      if (saved) {
        dispatch(setFullState(saved));
      } else {
        dispatch(loadPosts(1));
      }
    };

    init();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'background') {
        saveData('posts_state', postsState);
      }
    });

    return () => subscription.remove();
  }, [postsState]);

  return <AppNavigator />;
};