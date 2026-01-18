// import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { FormComponent, FormFieldProps } from "@/components/form";
import { SignInDTO, SignInDTOT, UserT } from "@/models";
import { UserActions, useVerifyUser } from "@/store";
import { formTemplateProps as formTemplateProps } from "./constants";
import { notifierError, notifierSuccess } from "@/store/ultils";

export const SignIn = ({ className }: { className?: string }) => {
  const navigate = useNavigate();

  const { userExistsWithPassword } = useVerifyUser();

  const initialState = {
    username: "",
    password: "",
  };

  const formFields: FormFieldProps[] = Object.entries(initialState).map(
    ([key, value]) => {
      const valueType = key === "password" ? "password" : "text";

      return {
        type: "input",
        valueType,
        visible: "visible",
        name: key,
        value: value,
      };
    }
  );

  const verifyData = (data: Partial<UserT>) => {
    const errors = new SignInDTO(data as unknown as SignInDTOT).validate();
    const isUserExists = userExistsWithPassword(data.username!, data.password!);

    if (errors.length) {
      notifierError(errors);
      return true;
    }

    if (!isUserExists) {
      notifierError(["User does not exists"]);
      return true;
    }

    notifierSuccess("User signed in");

    navigate("/");

    const { username, id } = isUserExists as UserT;
    return { username, id };
  };

  const { title, subtitle, buttonLabel } = formTemplateProps("Sign In");

  return (
    <div className="flex flex-col items-center justify-center align-middle h-[75dvh]">
      <FormComponent
        title={title}
        subtitle={subtitle}
        buttonLabel={buttonLabel}
        submitAction={UserActions.SIGN_IN}
        formFields={formFields}
        callback={verifyData}
        classname={className}
      />
      <div className="p-4">
        <p className="text-gray-500 underline">
          <Link id="redirect-link" to={`/signup`}>
            {`Go to Sign Up`}
          </Link>
        </p>
      </div>
    </div>
  );
};
