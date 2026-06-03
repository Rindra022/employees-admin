import { useGetList } from 'react-admin';
import { Box, Card, CardContent, Typography, CircularProgress } from '@mui/material';


interface StatCardProps {
    title: string;
    resource: string;
    filter?: Record<string, unknown>;
}

const StatCard = ({ title, resource, filter = {} }: StatCardProps) => {
    const { total, isPending } = useGetList(resource, {
        filter,
        pagination: { page: 1, perPage: 1 },
        sort: { field: 'id', order: 'ASC' },
    });

    return (
        <Card sx={{ minWidth: 200, flex: 1 }}>
            <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    {title}
                </Typography>
                {isPending ? (
                    <CircularProgress size={32} />
                ) : (
                    <Typography variant="h3" color="primary" fontWeight="bold">
                        {total ?? 0}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
};

export const Dashboard = () => (
    <Box sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
            Tableau de bord
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 2 }}>
            <StatCard title="Total employees" resource="employees" />
            <StatCard title="Active employees" resource="employees" filter={{ active: true }} />
            <StatCard title="Total interns" resource="interns" />
            <StatCard title="Paid interns" resource="interns" filter={{ paid: true }} />
        </Box>
    </Box>
);
