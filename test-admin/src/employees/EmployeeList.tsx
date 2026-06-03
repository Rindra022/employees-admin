import {
    List,
    DataTable,
    TextField,
    NumberField,
    BooleanField,
    SearchInput,
    SelectInput,
    Pagination,
    EditButton,
    DeleteButton,
} from 'react-admin';
import {departmentChoices} from "../constants/departements.ts";
import {QuickStatusToggle} from "../QuickStatusToggle.tsx";



const employeeFilter = [
    <SearchInput source="q" placeholder="Search.." alwaysOn/>,
    <SelectInput source="department" choices={departmentChoices}/>
];

const PostPagination = () => <Pagination rowsPerPageOptions={[4,8,50,100]}/>

export const EmployeeList = () =>(
    <List
        filters= {employeeFilter}
        perPage={2}
        pagination={<PostPagination/>}
    >
        <DataTable rowClick="show" bulkActionButtons={false}>
            <DataTable.Col source="prenom" field={TextField}/>
            <DataTable.Col source="nom" field={TextField}/>
            <DataTable.Col source="email" field={TextField}/>
            <DataTable.Col source="department" field={TextField}/>
            <DataTable.Col source="salary">
                <NumberField
                    source="salary"
                    label="Salary"
                    options={{ style: 'currency', currency: 'EUR' }}
                />
            </DataTable.Col>
            <DataTable.Col source="active" field={BooleanField}/>

            <QuickStatusToggle/>
            <EditButton/>
            <DeleteButton/>
        </DataTable>
    </List>

)