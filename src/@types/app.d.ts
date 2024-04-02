type IndexDbKeysType = 'form';

type DatabaseTypes = IndexDbKeysType | 'user' | 'index';

interface FormFieldType {
    label: string,
    name: string,
    option?: { value: string, label: string }[],
    type: 'text' | 'number' | 'date' | 'textarea' | 'tel' | 'select' | 'multiselect' | 'file',
    validation?: RegisterOptions<{ [key: string]: string; } | string>,
}
