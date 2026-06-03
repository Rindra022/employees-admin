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
import {DepartmentStats} from "../DepartmentStats.tsx";
import {InternsByManager} from "../interns/InternsByManager.tsx";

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
            <NumberField
                source="salary"
                label="Salary"
                options={{ style: 'currency', currency: 'EUR' }}
            />
            <BooleanField source="active" />

            <DepartmentStats/>
            <InternsByManager/>
        </SimpleShowLayout>
    </Show>
);