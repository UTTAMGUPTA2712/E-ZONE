import { db } from 'src/config';
import { FieldPath, collection, getDocs, query, where } from 'firebase/firestore';

export const getFilteredDocuments = async (database: string, whereQuery: { name: string | FieldPath; operator: '=='; value: unknown; }) => {
    const colRef = collection(db, database);
    console.log('colRef: ', colRef);
    let result = null;
    let error = null;

    console.log('whereQuery: ', whereQuery);
    try {
        const q = query(colRef, where(whereQuery.name, whereQuery.operator, whereQuery.value));
        console.log('q: ', q);
        const querySnapshot = await getDocs(q);
        console.log('querySnapshot: ', querySnapshot);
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
