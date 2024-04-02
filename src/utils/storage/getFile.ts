import { firebaseStorage } from 'src/config';
import { getDownloadURL, ref } from 'firebase/storage';

export const GetFile = async (path: string) => {
    if (!path) return '';
    const pathRef = ref(firebaseStorage, path);

    try {
        const url = await getDownloadURL(pathRef);
        return url;
    } catch (e) {
        return '';
    }
};
