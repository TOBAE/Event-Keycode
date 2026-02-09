import { useState, useEffect } from "react"
import './Account.css'
import {FaCamera, FaSignOutAlt } from "react-icons/fa"
import { useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("userInfo"));

  const [user, setUser] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    image: "" // Store image URL
  });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     const imageUrl = URL.createObjectURL(file);
  //     setFormData({ ...formData, image: imageUrl });
  //   }
  // };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file); // Convert image to Base64
    }
  };

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem("userInfo", JSON.stringify(formData)); 
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo"); 
    navigate("/login"); 
    console.log("User logged out");

  };

  return (
    <div className="account_container">
      
      <div className="account_card">
        {isEditing ? (
          <button className="save_btn" onClick={handleSave}>Save</button>
         ) : (
          <button className="edit_btn" onClick={() => setIsEditing(true)}>Edit</button>)
        }

        <div className="profile_section">
          <div className="profile_img">
            <label htmlFor="imageUpload" className="image_upload_label">
              <img src={formData.image || "https://via.placeholder.com/100"}
                alt="User profile"
                className="image_overlay" 
              />
              
              {isEditing && ( <FaCamera className="camera_icon"/> )}
            </label>

            {isEditing && (
              <input type="file" id="imageUpload" accept="image/*" className="hidden" onChange={handleImageChange} />
            )}

          </div>

        </div> 

        <div className="acc_form">
          <div className="acc_group">
            <label className="acc_label">Name</label>
            <input type="text" name="name" value={formData.name} 
             onChange={handleChange} disabled={!isEditing} className="acc_field"
            />
          </div>

          <div className="acc_group">
            <label className="acc_label">Email</label>
            <input type="email" name="email" value={formData.email} 
             onChange={handleChange} disabled={!isEditing} className="acc_field"
            />
          </div>
          
          <div className="log_box">
            <button className="logout_btn" onClick={handleLogout}>
              <FaSignOutAlt className="btn_icon" />Logout
            </button>
          </div> 
        </div> 
        
      </div>
    </div>

  );
}

export default Account