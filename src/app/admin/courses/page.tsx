'use client';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import { Add, List, Refresh, Style, Visibility } from '@mui/icons-material';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormComponent, Modal, View } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { courseFields } from 'src/libs';
import { AddCourse, GetCourse, setCardType } from 'src/store';
import 'src/page-component/Admin/Admin.styles.scss';

const AdminCoursesPage = () => {
    const services = useAppSelector((state) => state.courses.courses);
    const formRef = useRef<FormHandle | null>(null);
    const dispatch = useAppDispatch();
    const view = useAppSelector((state) => state.app.cardType);
    const router = useRouter();
    const [formData, setformData] = useState({});
    const [loading, setLoading] = useState(false);
    const showNotification = useNotification();

    const getData = async () => {
        setLoading(true);
        await dispatch(GetCourse());
        setLoading(false);
    };

    const ToggleView = () => {
        dispatch(setCardType(view === 'card' ? 'list' : 'card'));
    };

    const handleForm = async () => {
        setLoading(true);
        try {
            const res = formRef.current?.submitForm() as { [key: string]: string } | undefined;
            const data = {
                uuid: res?.name?.split(' ')?.map((word) => word[0]?.toUpperCase())?.join(''),
                name: res?.name,
                description: res?.description
            };
            await dispatch(AddCourse(data));
            setformData({});
            showNotification('Course added successfully!', 'success');
            setLoading(false);
            return true;
        } catch (error) {
            setLoading(false);
            return false;
        }
    };

    useEffect(() => {
        if (services.length === 0) getData();
    }, []);

    return (
        <Box sx={{ padding: '30px' }}>
            <Stack direction="row" alignItems="center">
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h4">Courses</Typography>
                </Box>
                <Box>
                    <IconButton onClick={ToggleView}>
                        {view === 'card' ? <Style titleAccess="Toggle Card View" /> : <List titleAccess="Toggle List View" />}
                    </IconButton>
                    <IconButton onClick={getData}>
                        <Refresh titleAccess="Refresh Data" />
                    </IconButton>
                    <Modal title="Add New Course" buttonType="icon" onConfirm={handleForm} onCancel={() => setformData({})}>
                        <FormComponent sx={{ gap: 2, minWidth: '500px' }} fields={courseFields} formData={formData} setformData={setformData} showButton={false} ref={formRef} />
                    </Modal>
                </Box>
            </Stack>
            <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Courses</Typography>
            <Box className={`${view}-view`}>
                {services.map((service) => {
                    const actionButtons = [
                        { text: 'View students', onClick: () => { router.push(`/student?id=${service.uuid}&message=${service.name}`); }, icon: <Visibility /> },
                        { text: 'Add Students', onClick: () => { router.push(`/register?id=${service.uuid}&message=${service.name}`); }, icon: <Add /> }
                    ];
                    return (
                        <Fragment key={service.uuid}>
                            <View type={view} title={service.name} description={service.description} actionButtons={actionButtons} />
                        </Fragment>
                    );
                })}
            </Box>
        </Box>
    );
};

export default AdminCoursesPage; 