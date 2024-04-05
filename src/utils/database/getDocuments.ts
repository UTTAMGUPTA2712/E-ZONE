import { db } from 'src/config';
import { collectionGroup, getDocs, query, startAfter, limit } from 'firebase/firestore';

export const GetDocuments = async (database: string, lastVisibleDoc?: unknown, pageSize?: number) => {
    const colRef = collectionGroup(db, database);

    let result = null;
    let error = null;

    try {
        let q = query(colRef);
        if (pageSize) {
            if (lastVisibleDoc) {
                q = query(q, startAfter(lastVisibleDoc), limit(pageSize));
            } else {
                q = query(q, limit(pageSize));
            }
        }

        const querySnapshot = await getDocs(q);
        result = querySnapshot.docs.map((doc) => doc.data());
    } catch (e) {
        error = e;
    }

    console.log('error: ', error);
    return { result, error };
};
