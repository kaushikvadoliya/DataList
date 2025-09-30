import React from 'react';
import { FlatList, FlatListProps } from 'react-native';
import { User } from '../../screens/DataScreen/type';
import { StyleSheet } from 'react-native';

export type DataListProps = {
  data: User[];
} & FlatListProps<User>;

const DataList = ({ data, ...rest }: DataListProps) => {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={styles.flatList}
      {...rest}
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
