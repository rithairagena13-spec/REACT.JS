import React from 'react';
import './popup.css';
const Popup = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;
  return (
    <div className="popup"> 
        <div className="popup-content">
            <button className="close-btn" onClick={onClose}>
                &times;
                </button> 
                <div className="popup-children">{children}
                    
                </div>
        </div>
    </div>
  )
}   

export default Popup;