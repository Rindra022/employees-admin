import { Admin , Resource} from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./dataProvider";
import {EmployeeList} from "./employees/EmployeeList.tsx";
import {EmployeeCreate} from "./employees/EmployeeCreate.tsx";
import {EmployeeEdit} from "./employees/EmployeeEdit.tsx";
import {EmployeeShow} from "./employees/EmployeeShow.tsx";
import {InternList} from "./interns/InternList.tsx";
import {InternEdit} from "./interns/InternEdit.tsx";
import {InternCreate} from "./interns/InternCreate.tsx";
import {InternShow} from "./interns/InternShow.tsx";
import {Dashboard} from "./DashBoard.tsx";

export const App = () => (
  <Admin layout={Layout} dataProvider={dataProvider} dashboard={Dashboard}>
    <Resource
        name="employees"
        list={EmployeeList}
        create={EmployeeCreate}
        edit={EmployeeEdit}
        show={EmployeeShow}
        options={{label: 'Employees'}}
    />
    <Resource
        name="interns"
        list={InternList}
        edit={InternEdit}
        create={InternCreate}
        show={InternShow}
        options={{label: 'Interns'}}
    />
  </Admin>
);
