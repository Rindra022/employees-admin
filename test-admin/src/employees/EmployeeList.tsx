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



//q : cherche tout dans chaque colonne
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
        <DataTable rowClick="show">
            <DataTable.Col source="prenom" field={TextField}/>
            <DataTable.Col source="nom" field={TextField}/>
            <DataTable.Col source="email" field={TextField}/>
            <DataTable.Col source="department" field={TextField}/>
            <DataTable.Col source="salary" field={NumberField}/>
            <DataTable.Col source="active" field={BooleanField}/>

            <EditButton/>
            <DeleteButton/>
        </DataTable>
    </List>

)