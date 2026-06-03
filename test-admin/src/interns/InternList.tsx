import {
    DataTable,
    EmailField,
    List,
    ReferenceField,
    NumberField,
    TextField,
    TextInput,
    SelectInput,
    EditButton,
    DeleteButton,
} from 'react-admin';
import {departmentChoices} from "../constants/departements.ts";
import {renumerationChoices} from "../constants/renumeration.ts";

const internFilter = [
    <TextInput source="q" label="search" alwaysOn/>,
    <SelectInput
        source={"department"}
        choices={departmentChoices}
        alwaysOn
    />,
    <SelectInput
        source="paid"
        choices ={renumerationChoices}
        alwaysOn
    />

]

export const InternList = () => (
    <List filters={internFilter} perPage={5}>
        <DataTable>
            <DataTable.Col source="prenom"/>
            <DataTable.Col source="nom"/>
            <DataTable.Col source="email" >
                <EmailField source="email" />
            </DataTable.Col>
            <DataTable.Col source="department"/>
            <DataTable.Col source="salary">
                <NumberField
                    source="salary"
                    options={{style:'currency', currency: 'EUR'}}
                />
            </DataTable.Col>
            <DataTable.Col source="managerId">
                <ReferenceField source="managerId" reference="employees" />
                <TextField source="prenom"/>{" "}<TextField source="nom"/>
            </DataTable.Col>

            <EditButton/>
            <DeleteButton/>
        </DataTable>
    </List>
);