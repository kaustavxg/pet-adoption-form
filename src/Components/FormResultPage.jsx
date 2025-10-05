import { useLocation } from "react-router-dom";
import FormResult from "./FormResult";

function FormResultPage(){
    const location = useLocation();
    const formData = location.state;

    return (
        <div>
            <FormResult
                petName={formData.petName}
                petType={formData.petType}
                breed={formData.breed}
                email={formData.email}
                yourName={formData.yourName}
                phoneNumber={formData.phoneNumber}
            />
        </div>
    )
}

export default FormResultPage