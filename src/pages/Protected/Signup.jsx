import React from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../../app/config/firebase";
import { setDoc, doc } from "firebase/firestore";
import { Card, CardBody } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../../app/constant";
import "../../assets/style.css";
import { FirebaseError } from "firebase/app";
import toast from "react-hot-toast";

const validationSchema = yup.object().shape({
  email: yup.string().required().matches(),
  first_name: yup.string().required().trim().min(3).max(15),
  last_name: yup.string().trim().max(15),
  password: yup.string().required().matches().min(8),
  confirm_password: yup
    .string()
    .required()
    .oneOf([yup.ref("password")], "confirm password not matched"),
});

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "all",
    resolver: yupResolver(validationSchema),
  });
  const navigate = useNavigate();

  const signUpForm = async (data) => {
    console.log(data);

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      if (res.user.uid) {
        await setDoc(doc(db, "Usersdata", res.user.uid), {
          user_id: res.user.uid,
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
        });

        reset();
        toast.success(" Registered Successfully", {
          duration: 1000,
        });

        navigate(APP_ROUTES.LOGIN);
      }
    } catch (err) {
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case "auth/email-already-in-use":
            toast.error("Email already exists. Please log in instead.", {
              duration: 2000,
            });
            break;
          case "auth/invalid-email":
            toast.error("Invalid email format.", {
              duration: 2000,
            });
            break;
          case "auth/weak-password":
            toast.error("Password should be at least 6 characters.", {
              duration: 2000,
            });
            break;
          case "permission-denied":
            toast.error(
              "Missing or insufficient permissions to perform this operation.",
              {
                duration: 2000,
              }
            );
            break;
          default:
            toast.error(err.message, {
              duration: 2000,
            });
            break;
        }
      } else {
        toast.error(err.message, {
          duration: 1000,
        });
      }
    }
  };

  return (
    <section className="public-section">
      <div className="container ">
        <div className="row justify-content-center">
          <div className="col-6 mt-5">
            <div className="loginpage">
              <Card className="cardlogin border-black mb-3">
                <h3 className="loginsigntitle">Signup</h3>
                <Card.Body>
                  <form onSubmit={handleSubmit(signUpForm)}>
                    <div className="inputsname">
                      <div>
                        <label htmlFor="first_name">First name</label>
                        <input
                          className="w-100 mb-3 "
                          {...register("first_name")}
                          id="first_name"
                          name="first_name"
                          type="text"
                        />
                        <div className="validations">
                          {errors.first_name && (
                            <span>{errors.first_name.message}</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="last_name">Last name</label>
                        <input
                          className="w-100 mb-3 "
                          {...register("last_name")}
                          id="last_name"
                          name="last_name"
                          type="text"
                        />
                      </div>
                      <div>
                        <label htmlFor="email">Email</label>
                        <input
                          className="w-100 mb-3 "
                          {...register("email")}
                          id="email"
                          name="email"
                          type="email"
                        />
                        <div className="validations">
                          {errors.email && <span>{errors.email.message}</span>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="password">Password</label>
                        <input
                          className="w-100 mb-3 "
                          {...register("password")}
                          id="password"
                          name="password"
                          type="password"
                        />
                        <div className="validations">
                          {errors.password && (
                            <span>{errors.password.message}</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="confirm_password">
                          Confirm password
                        </label>
                        <input
                          className="w-100 mb-3 "
                          {...register("confirm_password")}
                          id="confirm_password"
                          name="confirm_password"
                          type="password"
                        />
                        <div className="validations">
                          {errors.confirm_password && (
                            <span>{errors.confirm_password.message}</span>
                          )}
                        </div>
                      </div>

                      <button className="submitbutton" type="submit">
                        Register
                      </button>
                    </div>
                  </form>
                  <div className="d-flex justify-content-center">
                    <p className="text-white mt-1">
                      Already have an account.
                      <span className=" ABC px-2 ">
                        <Link className="login-link" to={APP_ROUTES.LOGIN}>
                          Login
                        </Link>
                      </span>
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;
