import { FormComponent } from "../../../components/form/FormComponent";
import { useGetInitialState } from "../../../utils/store-hooks";
import { genericDataT } from "../../../utils/store-functions";
import { StoreActionsEnum } from "../../../stores";
import { Link } from "react-router-dom";
import { useValidateUser } from "../../../utils/validators/users/validate-user";

export const SignUpContainer = () => {
  const validate = useValidateUser();

  const {initialUser} = useGetInitialState();

  const formFields: genericDataT[] = Object.entries(initialUser()).map(
    ([key, value]) => ({
      type: key === "id" ? "hidden" : "text",
      name: key,
      value: key === "id" ? Number(value) + 1 : value,
    })
  );

  const verifyData = (data: genericDataT) => {
    const errors = validate(data, "signup");

    if (errors) {
      alert(`Please, check the following fields:\n ${errors}.`);
      return true;
    }

    const element = document.getElementById("redirect") as HTMLLinkElement;
    element.click();
    return false;
  };

  return (
    <>
      <div>
        <FormComponent
          title="Sign Up"
          subtitle="Please, fill the form to Sign Up"
          submitAction={StoreActionsEnum.SIGN_UP}
          formFields={formFields}
          callback={verifyData}
        />
      </div>
      <div>
        <p>
          You aldready have an account?{" "}
          <Link id="redirect" to="/signin">
            SignIn
          </Link>
        </p>
      </div>
    </>
  );
};
