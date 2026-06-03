import { useRecordContext, useUpdate } from 'react-admin';
import { Button } from '@mui/material';

export const QuickStatusToggle = () => {
    const record = useRecordContext();
    const [update, { isPending }] = useUpdate();

    if (!record) return null;

    const toggleStatus = () => {
        update('employees', {
            id: record.id,
            data: { active: !record.active },
            previousData: record,
        });
    };

    return (
        <Button
            size="small"
            onClick={toggleStatus}
            disabled={isPending}
        >
            {record.active ? 'Désactiver' : 'Activer'}
        </Button>
    );
};