import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import {Post} from '../types';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  post: Post;
  
}

const PostItem = ({post}: Props) => {
  const navigation = useNavigation<NavProp>();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Detail', {id: post.id})}>
      <View style={styles.container}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(PostItem);

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  body: {
    color: '#555',
  },
});