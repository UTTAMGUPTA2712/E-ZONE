import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { database } from 'src/libs';
import { db, firebaseApp } from 'src/config/firebase';
import { UserRole } from '../../libs/roles';

const provider = new GoogleAuthProvider();
const auth = getAuth(firebaseApp);

export const GoogleLogin = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const userDocRef = doc(db, database.user, result.user.email as string);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            const sendingdata = {
                email: result.user.email,
                name: result.user.displayName,
                photo: result.user.photoURL,
                phoneNumber: result.user.phoneNumber,
                role: UserRole.User,
            };
            const response = await setDoc(userDocRef, sendingdata);
            console.log('response: ', response);
            return sendingdata;
        }
        return userDoc.data();
    } catch (error) {
        console.log(error);
        throw new Error('Error in google login');
    }
};
