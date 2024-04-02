import { doc, setDoc } from 'firebase/firestore';
import { db } from 'src/config/firebase';
import { indexDbKeys } from 'src/libs';
import { addIndexValue, getIndexValue } from '../indexDb';

export const SetDocument = async (database: IndexDbKeysType, data: any, currentId?: string) => {
    const currentYear = new Date().getFullYear();
    const indexKey = indexDbKeys[database];
    console.log('indexKey: ', indexKey);
    const { result: index } = await getIndexValue(indexKey);
    const id = currentId || `EZA${currentYear}${String(index + 1).padStart(4, '0')}`;

    const newData = { ...data, userId: id };
    await setDoc(doc(db, database, id), newData);
    await addIndexValue(indexKey);
    return newData;
};
