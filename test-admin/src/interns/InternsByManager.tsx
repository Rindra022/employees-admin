import { useRecordContext, useGetList } from 'react-admin';
import {
    Box,
    Typography,
    CircularProgress,
    Alert,
} from '@mui/material';

export const InternsByManager = () => {
    const employee = useRecordContext();

    const { data, isPending, error } = useGetList(
        'interns',
        {
            filter: { managerId: employee?.id },
            pagination: { page: 1, perPage: 100 },
            sort: { field: 'nom', order: 'ASC' },
        },
        { enabled: !!employee?.id }
    );

    if (!employee) return null;
    if (isPending) return <CircularProgress size={20} />;
    if (error) return <Alert severity="error">Erreur</Alert>;

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="h6">
                Supervised interns ({data?.length || 0})
            </Typography>

            {!data || data.length === 0 ? (
                <Typography variant="body2">
                    No Interns
                </Typography>
            ) : (
                <ul>
                    {data.map((intern) => (
                        <li key={intern.id}>
                            {intern.prenom} {intern.nom} - {intern.department}
                        </li>
                    ))}
                </ul>
            )}
        </Box>
    );
};