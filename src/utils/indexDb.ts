import { db } from 'src/config';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { database } from 'src/libs';

export const getIndexValue = async (id: string) => {
    const docRef = doc(db, database.index, id);
    let result = null;
    let error = null;
    try {
        const data = await getDoc(docRef);
        result = (data?.data()?.count) || 0;
    } catch (e) {
        error = e;
    }
    return { result, error };
};

export const addIndexValue = async (id: string) => {
    const docRef = doc(db, database.index, id);
    let result = null;
    let error = null;
    try {
        const data = await getDoc(docRef);
        const response = await setDoc(docRef, { count: (data.data()?.count || 0) + 1 });
        result = response;
    } catch (e) {
        error = e;
    }
    return { result, error };
};
