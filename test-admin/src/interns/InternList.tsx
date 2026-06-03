import {
    BooleanField,
    Datagrid,
    DeleteButton,
    EditButton,
    List,
    NumberField,
    ReferenceField,
    SelectInput,
    TextField,
    useCreate,
} from 'react-admin';
import { Button } from '@mui/material';
import {departmentChoices} from "../constants/departements.ts";
import {renumerationChoices} from "../constants/renumeration.ts";

const internFilters = [
    <SelectInput
        key="department"
        source="department"
        choices={departmentChoices}
    />,
    <SelectInput
        source="paid"
        choices ={renumerationChoices}
        alwaysOn
    />
];

export const InternList = () => {
    const [create] = useCreate();

    const addIntern = () => {
        create('interns', {
            data: {
                prenom: 'New',
                nom: 'Intern',
                managerId: 1,
                department: 'RH',
                email: '',
                salary: 0,
                paid: false,
            },
        });
    };

    return (
        <>
            <Button onClick={addIntern} variant="outlined">
                Add intern
            </Button>

            <List filters={internFilters} perPage={10}>
                <Datagrid rowClick="show">
                    <TextField source="prenom" />
                    <TextField source="nom" />
                    <TextField source="email" />
                    <TextField source="department" />

                    <NumberField
                        source="salary"
                        options={{ style: 'currency', currency: 'EUR' }}
                    />

                    <BooleanField source="paid" />

                    <ReferenceField source="managerId" reference="employees">
                        <TextField source="prenom" />{" "}
                        <TextField source="nom" />
                    </ReferenceField>

                    <EditButton />
                    <DeleteButton />
                </Datagrid>
            </List>
        </>
    );
};