import {
    BooleanInput,
    Edit,
    NumberInput,
    ReferenceInput,
    SelectInput,
    SimpleForm,
    TextInput,
    required,
    email,
    minValue,
    useRecordContext,
} from 'react-admin';
import { useWatch } from 'react-hook-form';
import {departmentChoices} from "../constants/departements.ts";

const InternTitle = () => {
    const record = useRecordContext();
    if (!record) return <span>Modifier stagiaire</span>;
    return <span>Modifier : {record.prenom} {record.nom}</span>;
};

const SalaryInput = () => {
    const paid = useWatch({ name: 'paid' });
    return (
        <NumberInput
            source="salary"
            label="Remuneration (€)"
            validate={paid ? [required(), minValue(0)] : [minValue(0)]}
        />
    );
};

const ManagerReferenceInput = () => {
    const department = useWatch({ name: 'department' });
    return (
        <ReferenceInput
            source="managerId"
            reference="employees"
            filter={department ? { department, active: true } : { active: true }}
        >
            <SelectInput
                label="Manager"
                optionText={(record) => `${record.prenom} ${record.nom}`}
                validate={required()}
            />
        </ReferenceInput>
    );
};

export const InternEdit = () => (
    <Edit title={<InternTitle />} redirect="list">
        <SimpleForm>
            <TextInput source="prenom" label="Prénom" validate={required()} />
            <TextInput source="nom" label="Nom" validate={required()} />
            <TextInput source="email" label="Email" validate={[required(), email()]} />
            <SelectInput
                source="department"
                label="Département"
                validate={required()}
                choices={departmentChoices}
            />
            <BooleanInput source="paid" label="Rémunéré ?" />
            <SalaryInput />
            <ManagerReferenceInput />
        </SimpleForm>
    </Edit>
);
