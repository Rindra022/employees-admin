import {
    BooleanInput,
    Create,
    NumberInput,
    SimpleForm,
    TextInput,
    SelectInput,
    required,
    minValue,
} from 'react-admin';

import {departmentChoices} from "../constants/departements.ts";


export const EmployeeCreate = () => (
    <Create redirect={"list"}>
        <SimpleForm>
            <TextInput source="prenom" validate={required()}/>
            <TextInput source="nom" validate={required()}/>
            <TextInput source="email" validate={required()}/>
            <SelectInput
                source={"department"}
                choices={departmentChoices}
                validate={required()}
            />
            <NumberInput
                source="salary"
                validate={[required(), minValue(1500)
            ]} />
            <BooleanInput source="active" defaultValue={true} />
        </SimpleForm>
    </Create>
);