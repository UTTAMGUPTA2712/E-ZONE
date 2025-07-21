import { db } from 'src/config';
import { doc, deleteDoc } from 'firebase/firestore';

export const DeleteDocument = async (database: string, id: string) => {
    const docRef = doc(db, database, id);
    
    try {
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        throw error;
    }
};