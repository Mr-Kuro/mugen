import { FormComponent } from "../../../components/form/FormComponent";
import { useGetInitialState } from "../../../utils/store-hooks";
import { genericDataT } from "../../../utils/store-functions";
import { StoreActionsEnum } from "../../../stores";
import { Link } from "react-router-dom";
import { useValidateUser } from "../../../utils/validators/users/validate-user";

export const SignInContainer = () => {
  const validate = useValidateUser();

  const { initialUser } = useGetInitialState();

  const formFields: genericDataT[] = Object.entries(initialUser())
    .map(([key, value]) => ({
      type: key === "id" ? "hidden" : "text",
      name: key,
      value,
    }))
    .filter((field) => field.name !== "name" && field.name !== "email" && field.name !== "id");

  const verifyData = (data: genericDataT) => {
    const errors = validate(data, "signin");

    if (errors) {
      alert(`Alert Message\n ${errors}.`);
      return true;
    }

    const element = document.getElementById("redirect") as HTMLLinkElement;
    element.click();
    return false;
  };

  return (
    <>
      <Link id="redirect" to="/todos" hidden={true}></Link>
      <div>
        <FormComponent
          title="Sign In"
          subtitle="Please, fill the form to Sign In"
          submitAction={StoreActionsEnum.SIGN_IN}
          formFields={formFields}
          callback={verifyData}
        />
      </div>
      <div>
        <p>
          You aldready have an account? <Link to="/signup">SignUp</Link>
        </p>
      </div>
    </>
  );
};
