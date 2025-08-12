import React, { useState } from 'react';
import axios from 'axios';

const ImageUpload = ({ onImageUpload }) => {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!image) {
            setError('Please select an image to upload.');
            return;
        }

        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('file', image);
        formData.append('upload_preset', 'your_upload_preset'); // Replace with your Cloudinary upload preset

        try {
            const response = await axios.post('https://api.cloudinary.com/v1_1/your_cloud_name/image/upload', formData); // Replace with your Cloudinary cloud name
            onImageUpload(response.data.secure_url);
        } catch (err) {
            setError('Image upload failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="image-upload">
            <input type="file" accept="image/*" onChange={handleImageChange} />
            <button onClick={handleUpload} disabled={loading}>
                {loading ? 'Uploading...' : 'Upload Image'}
            </button>
            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default ImageUpload;