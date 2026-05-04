import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useSelector} from 'react-redux';
import {RootState} from '../store';

type Props = {
  route: RouteProp<RootStackParamList, 'Detail'>;
};

const DetailScreen = ({route}: Props) => {
  const {id} = route.params;

  const post = useSelector((state: RootState) =>
    state.posts.data.find(p => p.id === id)
  );

  if (!post) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Post not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
  error: {
    fontSize: 16,
    color: 'red',
  },
});