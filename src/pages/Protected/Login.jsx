import { yupResolver } from "@hookform/resolvers/yup";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { auth, db } from "../../app/config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useDispatch } from "react-redux";
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Card } from "react-bootstrap";
import "../../assets/style.css";
import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../app/constant";
import { logindetails } from "../../app/redux/slices/Authslice";
import toast, { Toaster } from "react-hot-toast";
import { FirebaseError } from "firebase/app";

const validationSchema = yup.object().shape({
  email: yup.string().required().matches(),
  password: yup.string().required().matches().min(8),
});

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: yupResolver(validationSchema),
  });

  const [hidePass, setHidePass] = useState(true);

  const dispatch = useDispatch({});

  const loginform = async (data) => {
    console.log(data);
    let payloadData = {
      email: data.email,
      password: data.password,
    };
    try {
      const res = await signInWithEmailAndPassword(
        auth,
        payloadData.email,
        payloadData.password
      );
      if (res.user.accessToken) {
        const userDoc = await getDoc(doc(db, "Usersdata", res.user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();

          localStorage.setItem("userDetails", JSON.stringify(userData));
        }

        localStorage.setItem("access_token", res.user.accessToken);
        localStorage.setItem("email", res.user.email);
        localStorage.setItem("isAuth", true);
        let payload = {
          email: res.user.email,
          accessToken: res.user.accessToken,
          isAuth: true,
        };
        dispatch(logindetails(payload));
      } else {
        console.log("testing");
      }
    } catch (err) {
      if (FirebaseError) {
        toast.error("Invalid Credentials", {
          duration: 1000,
        });
      }
    }
  };

  return (
    <section className="public-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-6">
            <div className="loginpage">
              <Card className="cardlogin border-black mb-3">
                <h3 className="loginsigntitle">LOGIN</h3>
                <Card.Body>
                  <form onSubmit={handleSubmit(loginform)}>
                    <div className="inputsname">
                      <div className="mb-4">
                        <div>
                          <div>
                            <label htmlFor="email">Email</label>
                          </div>
                          <input
                            className="w-100 mb-1 "
                            {...register("email")}
                            id="email"
                            name="email"
                            type="email"
                          />
                        </div>
                        {errors.email && (
                          <div className="validations">
                            {<span>{errors.email.message}</span>}
                          </div>
                        )}
                      </div>

                      <div>
                        <div>
                          <div>
                            <label htmlFor="password">Password</label>
                          </div>
                          <div className="position-relative">
                            <input
                              className="w-100 mb-1"
                              {...register("password")}
                              id="password"
                              name="password"
                              type={`${hidePass ? "password" : "text"}`}
                            />
                            {hidePass ? (
                              <IoIosEye
                                className="pass-icon"
                                onClick={() => setHidePass(!hidePass)}
                              />
                            ) : (
                              <IoIosEyeOff
                                className="pass-icon"
                                onClick={() => setHidePass(!hidePass)}
                              />
                            )}
                          </div>
                        </div>

                        {errors.password && (
                          <div className="validations">
                            {<span>{errors.password.message}</span>}
                          </div>
                        )}
                      </div>

                      <button className="submitbutton" type="submit">
                        Login
                      </button>
                    </div>
                  </form>
                  <div className="d-flex justify-content-center">
                    <p className="text-white mt-1 ">
                      Create an account.
                      <span className=" ABC px-2 ">
                        <Link className="login-link" to={APP_ROUTES.SIGN_UP}>
                          Signup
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

export default Login;
