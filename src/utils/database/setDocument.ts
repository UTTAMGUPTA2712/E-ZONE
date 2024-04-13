import { doc, setDoc } from 'firebase/firestore';
import { db } from 'src/config/firebase';

export const SetDocument = async (database: IndexDbKeysType, data: any, uuid: string) => {
    console.log('db, database, uuid: ', db, database, uuid);
    console.log('data: ', data);
    const response = await setDoc(doc(db, database, uuid), data);
    console.log('response: ', response);
    return data;
};
