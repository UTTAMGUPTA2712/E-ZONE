export const forms = {};
export const applyLeaveFields: FormFieldType[] = [
    {
        type: 'select',
        name: 'leave_type',
        label: 'Leave Type',
        option: [
            { value: 'paid', label: 'Paid Leave' },
            { value: 'casual', label: 'Casual Leave' },
            { value: 'compensatory', label: 'Compensatory Leave' }
        ],
        validation: {
            required: 'Leave Type is required',
        }
    },
    {
        type: 'date',
        name: 'date',
        label: 'Select date range',
        validation: {
            required: 'Date is required'
        }
    },
    {
        type: 'select',
        name: 'start_date_session',
        label: 'Start date session',
        option: [
            { value: 'first half', label: 'First Half' },
            { value: 'second half', label: 'Second Half' }
        ],
        validation: {
            required: 'Start date session is required'
        }
    },
    {
        type: 'select',
        name: 'end_date_session',
        label: 'End date session',
        option: [
            { value: 'first half', label: 'First Half' },
            { value: 'second half', label: 'Second Half' }
        ],
        validation: {
            required: 'End Date session is required'
        }
    },
    {
        type: 'textarea',
        name: 'leave_note',
        label: 'Reason For Leave',
        validation: {

        }
    },
];

export const studentAdmissionFields: FormFieldType[] = [
    // {
    //     type: 'file',
    //     name: 'image',
    //     label: 'Image',
    //     validation: {
    //         required: 'Image is required'
    //     }
    // },
    {
        type: 'text',
        name: 'name',
        label: 'Name',
        validation: {
            required: 'Name is required',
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
        type: 'text',
        name: 'phone',
        label: 'Phone',
        validation: {
            required: 'Phone is required',
            pattern: {
                value: /^[0-9]{10}$/,
                message: 'Invalid phone number'
            }
        }
    },
    {
        type: 'select',
        name: 'course',
        label: 'Course',
        option: [
            { value: 'bca', label: 'BCA' },
            { value: 'bba', label: 'BBA' },
            { value: 'bcom', label: 'BCom' }
        ],
        validation: {
            required: 'Course is required'
        },
    },
    {
        type: 'select',
        name: 'semester',
        label: 'Semester',
        option: [
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3', label: '3' },
            { value: '4', label: '4' },
            { value: '5', label: '5' },
            { value: '6', label: '6' },
        ],
        validation: {
            required: 'Semester is required'
        },
    },
    {
        type: 'date',
        name: 'dob',
        label: 'Date of Birth',
        validation: {
            required: 'Date of birth is required'
        }
    },
];
