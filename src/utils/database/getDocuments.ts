import { db } from 'src/config';
import { collectionGroup, getDocs, query, startAfter, limit } from 'firebase/firestore';

export const GetDocuments = async (database: string) => {
    const colRef = collectionGroup(db, database);
    let result = null;
    let error = null;

    try {
        const querySnapshot = await getDocs(colRef);
        result = querySnapshot.docs.map((doc) => {
            const data = doc.data();
            if (data.dob) {
                data.dob = data.dob.toDate().toString();
            }
            return data;
        });
    } catch (e) {
        error = e;
    }

    return { result, error };
};
