import { db } from 'src/config';
import { collectionGroup, getDocs, query, startAfter, limit } from 'firebase/firestore';

export const GetDocuments = async (database: string) => {
    const colRef = collectionGroup(db, database);
    let result = null;
    let error = null;

    try {
        const querySnapshot = await getDocs(colRef);
        result = querySnapshot.docs.map((doc) => doc.data());
    } catch (e) {
        error = e;
    }

    return { result, error };
};
