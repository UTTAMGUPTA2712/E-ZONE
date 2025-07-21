type IndexDbKeysType = 'register' | 'course';

type DatabaseTypes = IndexDbKeysType | 'user' | 'index';

interface FormFieldType {
    label: string,
    name: string,
    option?: { value: string, label: string }[],
    type: 'text' | 'number' | 'date' | 'textarea' | 'tel' | 'select' | 'multiselect' | 'file' | 'password',
    validation?: RegisterOptions<{ [key: string]: string; } | string>,
}

interface FormHandle {
    submitForm: () => void;
    resetForm: () => void;
}

enum UserRole {
    Admin = 'admin',
    User = 'user',
    Student = 'student'
}
