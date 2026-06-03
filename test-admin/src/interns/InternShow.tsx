import {
    BooleanField,
    EmailField,
    NumberField,
    ReferenceField,
    Show,
    SimpleShowLayout,
    TextField,
    TopToolbar,
    ListButton,
    EditButton,
} from 'react-admin';
import {ManagerCard} from "../ManagerCard.tsx";

const InternShowActions = () => (
    <TopToolbar>
        <ListButton />
        <EditButton />
    </TopToolbar>
);

export const InternShow = () => (
    <Show actions={<InternShowActions />}>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="prenom" label="First name" />
            <TextField source="nom" label="Last name" />
            <EmailField source="email" label="Email" />
            <TextField source="department" label="Department" />
            <NumberField
                source="salary"
                label="Remuneration"
                options={{ style: 'currency', currency: 'EUR' }}
            />
            <BooleanField source="paid" label="Remunere" />

            <ReferenceField source="managerId" reference="employees" label="Manager" link="show">
                <TextField source="prenom" /> <TextField source="nom" />
            </ReferenceField>

            <ManagerCard />
        </SimpleShowLayout>
    </Show>
);
