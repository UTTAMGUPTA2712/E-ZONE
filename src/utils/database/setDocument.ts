import { doc, setDoc } from 'firebase/firestore';
import { db } from 'src/config/firebase';

export const SetDocument = async (database: IndexDbKeysType, data: any, uuid: string) => {
    await setDoc(doc(db, database, uuid), data);
    return data;
};
