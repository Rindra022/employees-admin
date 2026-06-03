import {
    BooleanInput,
    Edit,
    NumberInput,
    SimpleForm,
    TextInput,
    SelectInput,
    required,
    minValue,
} from 'react-admin';
import {EmployeeTitle} from "./EmployeeTitle.ts";
import {departmentChoices} from "../constants/departements.ts";

export const EmployeeEdit = () => (
    <Edit redirect={"list"} title={<EmployeeTitle/>}>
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
    </Edit>
);