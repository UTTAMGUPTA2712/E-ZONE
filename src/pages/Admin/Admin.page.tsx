import { Box } from '@mui/material';
import { Fragment, useEffect, useState } from 'react';
import { FormCardComponent } from 'src/components';
import { database } from 'src/libs';
import { GetDocuments } from 'src/utils';

const HomePage = () => {
  const [users, setUsers] = useState<any>([]);

  const getData = async () => {
    const { result, error } = await GetDocuments(database.form, null, 10);
    setUsers(result || []);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <Box>
      Admin Page
      {users.map((user: any) => (
        <Fragment key={user.userId}>
          <FormCardComponent data={user} image={user.image} />
        </Fragment>
      ))}
    </Box>
  );
};

export default HomePage;
