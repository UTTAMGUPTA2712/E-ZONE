import { indiaStates } from './india';

export const loginFormFields: FormFieldType[] = [
    {
        type: 'text',
        name: 'email',
        label: 'Email',
        validation: {
            required: 'Email is required',
            pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: 'Invalid email address'
            }
        }
    },
    {
        type: 'password',
        name: 'password',
        label: 'Password',
        validation: {
            required: 'Password is required'
        }
    }
];

export const courseFields: FormFieldType[] = [
    {
        type: 'text',
        name: 'name',
        label: 'Course Name',
        validation: {
            required: 'Course Name is required',
        }
    },
    {
        type: 'text',
        name: 'description',
        label: 'Description',
        validation: {
            required: 'Description is required',
        }
    }
];

export const studentAdmissionFields: FormFieldType[] = [
    {
        type: 'text',
        name: 'studentName',
        label: 'Student Name',
        validation: {
            required: 'Student name is required',
        }
    },
    {
        type: 'text',
        name: 'fatherName',
        label: 'Father Name',
        validation: {
            required: 'Father name is required',
        }
    },
    {
        type: 'text',
        name: 'motherName',
        label: 'Mother Name',
        validation: {
            required: 'Mother name is required',
        }
    },
    {
        type: 'date',
        name: 'dob',
        label: 'Date of Birth',
        validation: {
            required: 'Date of birth is required',
        }
    },
    {
        type: 'select',
        name: 'gender',
        label: 'Gender',
        option: [
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' }
        ],
        validation: {
            required: 'Gender is required',
        }
    },
    {
        type: 'text',
        name: 'qualification',
        label: 'Qualification',
        validation: {
            required: 'Qualification is required',
        }
    },
    {
        type: 'select',
        name: 'category',
        label: 'Category',
        option: [
            { value: 'general', label: 'General' },
            { value: 'obc', label: 'OBC' },
            { value: 'sc', label: 'SC' },
            { value: 'st', label: 'ST' },
            { value: 'ews', label: 'EWS' }
        ],
        validation: {
            required: 'Category is required',
        }
    },
    {
        type: 'select',
        name: 'state',
        label: 'State',
        option: [], // Will be populated from indiaStates
        validation: {
            required: 'State is required',
        }
    },
    {
        type: 'text',
        name: 'district',
        label: 'District',
        validation: {
            required: 'District is required',
        }
    },
    {
        type: 'textarea',
        name: 'address',
        label: 'Address',
        validation: {
            required: 'Address is required',
        }
    },
    {
        type: 'text',
        name: 'pincode',
        label: 'Pincode',
        validation: {
            required: 'Pincode is required',
            pattern: {
                value: /^[1-9][0-9]{5}$/,
                message: 'Invalid pincode format'
            }
        }
    },
    {
        type: 'tel',
        name: 'phone',
        label: 'Phone Number',
        validation: {
            required: 'Phone number is required',
            pattern: {
                value: /^[6-9]\d{9}$/,
                message: 'Invalid phone number format'
            }
        }
    },
    {
        type: 'text',
        name: 'email',
        label: 'Email',
        validation: {
            required: 'Email is required',
            pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: 'Invalid email address'
            }
        }
    },
    {
        type: 'file',
        name: 'photo',
        label: 'Photo',
        validation: {
            required: 'Photo is required',
        }
    }
];

export const forgotPasswordFields: FormFieldType[] = [
    {
        type: 'text',
        name: 'email',
        label: 'Email',
        validation: {
            required: 'Email is required',
            pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: 'Invalid email address'
            }
        }
    }
];

export const quizFields: FormFieldType[] = [
    {
        type: 'text',
        name: 'title',
        label: 'Quiz Title',
        validation: {
            required: 'Quiz title is required',
        }
    },
    {
        type: 'select',
        name: 'courseId',
        label: 'Course',
        option: [],
        validation: {
            required: 'Course selection is required'
        }
    },
    {
        type: 'number',
        name: 'timeLimit',
        label: 'Time Limit (minutes)',
        validation: {
            required: 'Time limit is required',
            min: {
                value: 5,
                message: 'Minimum time limit is 5 minutes'
            },
            max: {
                value: 180,
                message: 'Maximum time limit is 180 minutes'
            }
        }
    },
    {
        type: 'textarea',
        name: 'description',
        label: 'Description',
        validation: {}
    }
];
