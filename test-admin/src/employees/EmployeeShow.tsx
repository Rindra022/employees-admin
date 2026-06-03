import {
    BooleanField,
    EmailField,
    NumberField,
    Show,
    SimpleShowLayout,
    TextField,
    TopToolbar,
    ListButton,
    EditButton,
} from 'react-admin';

const EmployeesShowActions =() =>(
    <TopToolbar>
        <ListButton/>
        <EditButton/>
    </TopToolbar>
)

export const EmployeeShow = () => (
    <Show actions={<EmployeesShowActions/>}>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="prenom" />
            <TextField source="nom" />
            <EmailField source="email" />
            <TextField source="department" />
            <NumberField source="salary" />
            <BooleanField source="active" />
        </SimpleShowLayout>
    </Show>
);