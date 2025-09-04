import { yupResolver } from "@hookform/resolvers/yup";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { auth, db } from "../../app/config/firebase";
import { MdModeEdit } from "react-icons/md";
import toast from "react-hot-toast";

const validationSchema = yup.object().shape({
  first_name: yup.string().required().trim().min(3).max(15),
  last_name: yup.string().trim().max(15),
});

const Profiledetails = () => {
  const user = auth.currentUser;
  const [profileDetails, setProfileDetails] = useState(
    JSON.parse(localStorage.getItem("userDetails"))
  );
  const [editform, seteditform] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    seteditform(true);
    if (isSubmitted) {
      const fetchUpdatedDetails = async () => {
        if (user) {
          const userInfo = doc(db, "Usersdata", user.uid);
          try {
            const userDoc = await getDoc(userInfo);
            if (userDoc.exists()) {
              const updatedData = userDoc.data();
              setProfileDetails(updatedData);
              localStorage.setItem("userDetails", JSON.stringify(updatedData));
            }
          } catch (err) {
            console.log(err);
          }
        }
      };

      fetchUpdatedDetails();
      seteditform(true); // Disable the form after submission
      setIsSubmitted(false); // Reset submission state
    }
  }, [isSubmitted, user]);

  const edit = () => {
    seteditform(false);
  };

  const onSubmit = async (data) => {
    if (user) {
      const userInfo = doc(db, "Usersdata", user.uid);

      const newFirstName = data.first_name ?? "";
      const newLastName = data.last_name ?? "";

      // Check if there's any change in the data
      const hasChanges =
        newFirstName !== profileDetails.first_name ||
        newLastName !== profileDetails.last_name;

      if (hasChanges) {
        try {
          await updateDoc(userInfo, {
            first_name: newFirstName,
            last_name: newLastName,
          });

          // Update local storage and state
          const updatedProfileDetails = {
            ...profileDetails,
            first_name: newFirstName,
            last_name: newLastName,
          };
          localStorage.setItem(
            "userDetails",
            JSON.stringify(updatedProfileDetails)
          );
          setProfileDetails(updatedProfileDetails);

          setIsSubmitted(true); // Trigger re-render by updating submission state
          toast.success("Edited successfully", {
            duration: 1000,
          });
        } catch (err) {
          console.log(err);
        }
      } else {
        toast.error("No changes", {
          duration: 1000,
        });

        console.log("No changes detected, skipping update.");
      }
    }
  };

  return (
    <div className="profile-style">
      <section className="">
        <div className="container ">
          <div className="row">
            <div className="col">
              <Card className="profilecard border-red mb-5">
                <div className="h2profile">
                  <h1 className=" m-4 ">PROFILE</h1>
                </div>

                <Card.Body>
                  <form
                    className="mt-3 mb-4 "
                    onSubmit={handleSubmit(onSubmit)}
                  >
                    <div className="inputsprofile">
                      <div>
                        <label htmlFor="first_name">First Name</label>
                        <br />
                        <input
                          disabled={editform}
                          className="w-100 mb-3"
                          {...register("first_name")}
                          id="first_name"
                          name="first_name"
                          type="text"
                          defaultValue={profileDetails?.first_name}
                        />
                      </div>

                      <div>
                        <label htmlFor="last_name">Last Name</label>
                        <input
                          disabled={editform}
                          className="w-100 mb-3"
                          id="last_name"
                          name="last_name"
                          type="text"
                          defaultValue={profileDetails?.last_name}
                          {...register("last_name")}
                        />
                      </div>

                      <div>
                        <label htmlFor="email">Email</label>
                        <input
                          disabled
                          className="w-100 mb-3"
                          id="email"
                          name="email"
                          type="email"
                          value={profileDetails?.email}
                        />
                      </div>
                    </div>
                    <button className="editbutton mt-4  " onClick={edit}>
                      <div className="d-flex position-absolute mt-1">
                        <MdModeEdit />
                      </div>
                      Edit
                    </button>

                    <button className="submitprofile" disabled={editform}>
                      {" "}
                      Submit
                    </button>
                  </form>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profiledetails;
