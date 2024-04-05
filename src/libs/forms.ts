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
        name: 'name',
        label: 'Student Name',
        validation: {
            required: 'Name is required',
        }
    },
    {
        type: 'text',
        name: 'fatherName',
        label: 'Father Name',
        validation: {
            required: 'Father Name is required',
        }
    },
    {
        type: 'text',
        name: 'motherName',
        label: 'Mother Name',
        validation: {
            required: 'Mother Name is required',
        }
    },
    {
        type: 'date',
        name: 'dob',
        label: 'Date of Birth',
        validation: {
            required: 'Date of birth is required'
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
            required: 'Gender is required'
        },
    },
    {
        type: 'select',
        name: 'qualification',
        label: 'Qualification',
        option: [
            { value: '10th', label: '10th' },
            { value: '12th', label: '12th' },
            { value: 'Graduation', label: 'Graduation' },
            { value: 'Post Graduation', label: 'Post Graduation' }
        ],
        validation: {
            required: 'Qualification is required'
        },
    },
    {
        type: 'select',
        name: 'state',
        label: 'State',
        option: indiaStates,
        validation: {
            required: 'State is required'
        },
    },
    {
        type: 'select',
        name: 'district',
        label: 'District',
        option: [],
        validation: {
            required: 'District is required'
        },
    },
    {
        type: 'textarea',
        name: 'address',
        label: 'Address',
        validation: {
            required: 'Address is required'
        }
    },
    {
        type: 'text',
        name: 'phone',
        label: 'Phone',
        validation: {
            required: 'Phone is required',
            pattern: {
                value: /^[0-9]{10,}$/,
                message: 'Invalid phone number'
            }
        }
    },
    {
        type: 'text',
        name: 'pincode',
        label: 'Pincode',
        validation: {
            required: 'Pincode is required',
            pattern: {
                value: /^[0-9]{6,6}$/,
                message: 'Invalid pincode'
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
    // {
    //     type: 'file',
    //     name: 'image',
    //     label: 'Image',
    //     validation: {
    //         required: 'Image is required'
    //     }
    // },
];
