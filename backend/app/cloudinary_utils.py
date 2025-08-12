from cloudinary import CloudinaryImage, uploader
import os

CLOUDINARY_URL = os.getenv("CLOUDINARY_URL")

def upload_image(file):
    try:
        upload_result = uploader.upload(file)
        return upload_result['secure_url']
    except Exception as e:
        return str(e)

def delete_image(public_id):
    try:
        uploader.destroy(public_id)
        return True
    except Exception as e:
        return str(e)