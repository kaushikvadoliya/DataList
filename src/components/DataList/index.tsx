import React from 'react';
import { FlatList } from 'react-native';
import { User } from '../../screens/DataScreen/type';
import DataItem from '../DataItem';
import { StyleSheet } from 'react-native';

type DataListProps = {
  data: User[];
};

const DataList = ({ data }: DataListProps) => {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => <DataItem user={item} />}
      contentContainerStyle={styles.flatList}
    />
  );
};

export default DataList;

const styles = StyleSheet.create({
  flatList: {
    gap: 14,
    marginTop: 20,
  },
});
