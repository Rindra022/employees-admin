import { Admin , Resource} from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./dataProvider";
import {EmployeeList} from "./employees/EmployeeList.tsx";
import {EmployeeCreate} from "./employees/EmployeeCreate.tsx";
import {EmployeeEdit} from "./employees/EmployeeEdit.tsx";
import {EmployeeShow} from "./employees/EmployeeShow.tsx";
import {InternList} from "./interns/InternList.tsx";

export const App = () => (
  <Admin layout={Layout} dataProvider={dataProvider}>
    <Resource
        name="employees"
        list={EmployeeList}
        create={EmployeeCreate}
        edit={EmployeeEdit}
        show={EmployeeShow}
    />
    <Resource
        name="interns"
        list={InternList}
    />
  </Admin>
);
