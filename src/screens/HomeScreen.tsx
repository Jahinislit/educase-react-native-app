import React, {useEffect, useState, useCallback , useMemo} from 'react';
import {View, TextInput, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {RootState, AppDispatch} from '../store';
import {loadPosts, resetPosts} from '../store/postSlice';
import PostItem from '../components/PostItem';
import {useDebounce} from '../hooks/useDebounce';
import {LoadingView, ErrorView, EmptyView} from '../components/StateView';
import {Post} from '../types';

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {isFetching} = useSelector((s: RootState) => s.posts);
  const {data, loading, page, hasMore, error} = useSelector(
    (state: RootState) => state.posts,
  );

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (data.length === 0) {
      dispatch(loadPosts(1));
    }
  }, []);

  const handleLoadMore = () => {
    if (!loading && !isFetching && hasMore) {
      dispatch(loadPosts(page));
    }
  };

  const handleRetry = () => {
    dispatch(loadPosts(page));
  };

  

  const filteredData = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return data.filter(p => p.title.toLowerCase().includes(q));
  }, [data, debouncedSearch]);

  const renderItem = useCallback(({item}: {item: Post}) => {
    return <PostItem post={item} />;
  }, []);


  // 🔥 Full screen loading
  if (loading && data.length === 0) {
    return <LoadingView />;
  }

  // 🔥 Error state
  if (error && data.length === 0) {
    return <ErrorView message={error} onRetry={handleRetry} />;
  }

  return (
    <View style={{flex: 1}}>
      <TextInput
        placeholder="Search posts..."
        value={search}
        onChangeText={setSearch}
        style={{
          padding: 10,
          borderWidth: 1,
          margin: 10,
          borderRadius: 5,
        }}
      />

      {filteredData.length === 0 ? (
        <EmptyView message="No results found" />
      ) : (
        <FlatList
          data={filteredData}
          getItemLayout={(data, index) => ({
            length: 80,
            offset: 80 * index,
            index,
          })}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          refreshing={loading && page === 1}
          onRefresh={() => dispatch(resetPosts())}
        />
      )}
    </View>
  );
};

export default HomeScreen;