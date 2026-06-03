import { useRecordContext, useGetOne } from 'react-admin';
import { Typography, CircularProgress, Alert, Link } from '@mui/material';

export const ManagerCard = () => {
    const intern = useRecordContext();

    const { data: manager, isPending, error } = useGetOne(
        'employees',
        { id: intern?.managerId },
        { enabled: !!intern?.managerId }
    );

    if (!intern) return null;
    if (isPending) return <CircularProgress size={18} />;
    if (error) return <Alert severity="error">error</Alert>;
    if (!manager) return null;

    return (
        <div style={{ marginTop: 10 }}>
            <Typography variant="subtitle1">
                Manager : {manager.prenom} {manager.nom}
            </Typography>

            <Typography variant="body2">
                {manager.department} -
                <Link href={`mailto:${manager.email}`}>
                    {manager.email}
                </Link>
            </Typography>

            <Typography variant="body2">
                {manager.active ? 'Actif' : 'Inactif'}
            </Typography>
        </div>
    );
};