


import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "./EmailModal.css";
import { MdOutlineLock } from "react-icons/md";

// import { useEffect } from "react";                                                                         

function SendEmailModal(props) {                                                                                               


const handleGoogleLogin = () => {
  props.onHide();

<<<<<<< HEAD
  //  Call backend route
=======
  // 👉 Call backend route
>>>>>>> fafac74 (Initial commit)
  window.location.href = "https://oddsdrive1.com/api/auth/google";
};


 const handleOutlookLogin = () => {
    props.onHide();

<<<<<<< HEAD
    //  Outlook OAuth URL
=======
    // ✅ Outlook OAuth URL
>>>>>>> fafac74 (Initial commit)
    window.location.href = "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
  };


//  useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     const email = params.get("email");

//     console.log("User Email:", email);
//   }, []);
  return (
    <Modal
      {...props}
      size="lg"
      centered
      backdrop="static"
    >
<<<<<<< HEAD
        <Modal.Header closeButton>
=======
  <Modal.Header closeButton>
>>>>>>> fafac74 (Initial commit)
        <Modal.Title id="contained-modal-title-vcenter">
         Let's link your mailbox
        </Modal.Title>
      </Modal.Header>

<<<<<<< HEAD
      <Modal.Body className="3-modal-body">
=======
      <Modal.Body className="email-modal-body">
>>>>>>> fafac74 (Initial commit)
        
        {/* <h2 className="title"></h2> */}
        <p className="subtitle">
          Link your mailboxes to gain full functionality like emails, sequences,
          conversations, meetings and more.
        </p>

        <h5 className="section-title">Choose your email provider</h5>

        <div className="provider-container">
          <div className="provider-card active" onClick={handleGoogleLogin}>
<<<<<<< HEAD
            <img src="https://img.icons8.com/color/48/google-logo.png"/>
=======
            <img src="https://img.icons8.com/color/48/google-logo.png" />
>>>>>>> fafac74 (Initial commit)
            <p>Google <br />
            <span>Gmail / GSuite</span>
            </p>
          </div>

          <div className="provider-card" onClick={handleOutlookLogin}>
            <img src="https://img.icons8.com/color/48/microsoft-outlook-2019.png" />
            <p>Outlook <br />
               <span>Hotmail, Live, MSN</span>
            </p>
<<<<<<< HEAD
=======
           
>>>>>>> fafac74 (Initial commit)
          </div>
          <div className="provider-card">
              <div>
              <MdOutlineLock  className="lockicons"/>
              </div>
            <img src="https://img.icons8.com/ios/50/email.png" />
            <p>Other <br />
              <span>IMAP</span>
            </p>
          
          </div>
        </div>

        <div className="terms-box">
          <input type="checkbox" />
          <p style={{marginTop: "18px"}}>
            I agree to Terms of Service and Privacy Policy.
          </p>
        </div>
        <div className="footer-btn">
          <Button className="link-btn">Link mailbox</Button>
        </div>

      </Modal.Body>
    </Modal>
  );
}

export default SendEmailModal;