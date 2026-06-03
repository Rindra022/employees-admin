import { useRecordContext, useGetList } from 'react-admin';
import { Box, Typography, Chip, CircularProgress } from '@mui/material';

export const DepartmentStats = () => {
    const employee = useRecordContext();

    const { total, isPending } = useGetList(
        'employees',
        {
            filter: { department: employee?.department, active: true },
            pagination: { page: 1, perPage: 1 },
            sort: { field: 'id', order: 'ASC' },
        },
        { enabled: !!employee?.department }
    );

    if (!employee) return null;
    if (isPending) return <CircularProgress size={16} />;

    const colleagues = employee.active ? (total ?? 0) - 1 : (total ?? 0);

    return (
        <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2">
                Active colleagues in the department <strong>{employee.department}</strong> :
            </Typography>
            <Chip label={colleagues} color="primary" size="small" />
        </Box>
    );
};
