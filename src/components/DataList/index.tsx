import React, { ReactElement } from 'react';
import { FlatList, FlatListProps } from 'react-native';
import { StyleSheet } from 'react-native';
import DataItem from '../DataItem';

type DataListProps<T> = {
  data: T[];
  deleteItem: (id: number) => void;
  updateItem: (item: T) => void;
  renderListItem: ({ item, index }: { item: T; index: number }) => ReactElement;
} & Omit<FlatListProps<T>, 'data' | 'renderItem'>;

const DataList = <T extends { id: number }>({
  data,
  renderListItem,
  deleteItem,
  updateItem,
}: DataListProps<T>) => {
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={data}
      renderItem={({ item, index }) => {
        return (
          <DataItem
            onPress={() => deleteItem(item.id)}
            onUpdate={() => updateItem(item)}
          >
            {renderListItem({ item, index })}
          </DataItem>
        );
      }}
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
