import { db } from 'src/config';
import { doc, getDoc } from 'firebase/firestore';

export const GetDocument = async (database: string, id: string) => {
    const docRef = doc(db, database, id);

    let result = null;
    let error = null;

    try {
        const data = await getDoc(docRef);
        result = data.data() || null;
    } catch (e) {
        error = e;
    }

    return { result, error };
};
