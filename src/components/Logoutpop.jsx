import React from "react";
import { Modal } from "react-bootstrap";
import { RxCross2 } from "react-icons/rx";

export const Logoutpop = ({ logoutmodal, closelogoutmodal, logout }) => {
  const handleClose = () => {
    closelogoutmodal;
  };

  return (
    <>
      <div className="container logoutmodal">
        <div className="row w-60%">
          <div className="col-3 w-60%">
            <Modal
              size="sm"
              className=" bg-transparent"
              show={logoutmodal}
              backdrop="static"
              keyboard={false}
              contentClassName="modal-content-style"
            >
              <Modal.Header className="d-flex border-0 justify-content-center ">
                <span>Are you sure you want to logout</span>
              </Modal.Header>
              <Modal.Body className="modal-body p-0 m-0 d-flex  ">
                <button
                  type="button"
                  className="btn btn-secondary m-3"
                  onClick={logout}
                >
                  Logout
                </button>
                <button
                  type="button"
                  className="btn btn-secondary m-3"
                  data-dismiss="modal"
                  onClick={closelogoutmodal}
                >
                  Close
                </button>
              </Modal.Body>
            </Modal>
          </div>
        </div>
      </div>
    </>
  );
};
