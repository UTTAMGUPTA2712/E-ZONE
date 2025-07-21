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
        label: 'Full Name',
        validation: {
            required: 'Name is required',
        }
    },
    {
        type: 'password',
        name: 'password',
        label: 'Password',
        validation: {
            required: 'Password is required',
            minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
            },
            pattern: {
                value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/,
                message: 'Password must contain at least one letter and one number'
            }
        }
    },
    {
        type: 'password',
        name: 'confirmPassword',
        label: 'Confirm Password',
        validation: {
            required: 'Please confirm your password',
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
