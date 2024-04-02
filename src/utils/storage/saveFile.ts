import { ref, uploadBytes } from 'firebase/storage';
import { firebaseStorage } from 'src/config';

export const SaveFile = async (path: string, file: File) => {
    const storageRef = ref(firebaseStorage, path);
    const metadata = {
        contentType: file.type
    };
    return uploadBytes(storageRef, file, metadata);
};
