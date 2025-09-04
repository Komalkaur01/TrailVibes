import React from "react";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { RxCross2 } from "react-icons/rx";

export const MovieDetailPop = ({
  trailerModal,
  closeTrailerModal,
  movieTeaser,
}) => {
  const handleClose = () => {
    closeTrailerModal();
  };
  //console.log(movieTeaser, "movie teaserid");
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-6">
            <Modal
              size="lg"
              className="trailer-modal bg-transparent"
              show={trailerModal}
              onHide={handleClose}
              backdrop="static"
              dialogClassName="dialog-classname"
              keyboard={false}
              contentClassName="modal-content-style"
              centered={true}
            >
              <Modal.Header className="d-flex border-0 justify-content-between trailer-header">
                <span>Play trailer</span>{" "}
                <RxCross2 style={{ cursor: "pointer" }} onClick={handleClose} />
              </Modal.Header>
              <Modal.Body className="p-0 trialer-body">
                <iframe
                  style={{ width: "100%", height: "500px", display: "block" }}
                  src={`https://www.youtube.com/embed/${movieTeaser}`}
                />
              </Modal.Body>
            </Modal>
          </div>
        </div>
      </div>
    </>
  );
};
