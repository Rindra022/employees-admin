import{ useRecordContext} from 'react-admin'

export const EmployeeTitle = () =>{
    const record = useRecordContext();

    return record
        ? `Edit : ${record.prenom} ${record.nom}`
        : "Edit employee!"
}