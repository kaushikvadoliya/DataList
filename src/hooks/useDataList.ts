import { useState } from 'react';

export const useDataList = <T extends { id: number }>(data: T[]) => {
  const [listData, setListData] = useState(data);

  const set = (newData: T[]): T[] => {
    setListData(newData);
    return listData;
  };

  const add = (obj: T) => {
    setListData([...listData, obj]);
    return listData;
  };

  const remove = (id: number) => {
    const updatedData = listData.filter(item => item.id !== id);
    setListData(updatedData);
  };

  return { set, add, listData, remove };
};
