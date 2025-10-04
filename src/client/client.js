import axios from 'axios';

//const BASE_URL = import.meta.env.VITE_REACT_APP_BASE_URL;
const API_VERSION = "/api/v1"

//const BASE_URL = "http://localhost:8083/api/v1";

const fetchGetData = async (uri) => {
    const url = `${API_VERSION}${uri}`;
    try {
        return await axios.get(url);
    } catch (error) {
        console.error('Error fetching data for url: ', url, 'Error', error.message);
        throw error;
    }
};

const fetchPostData = async (uri,payload) => {
    const url = `${API_VERSION}${uri}`;
    console.log("This is my URL:",url);
    console.log("This is my Payload:",payload);
    try {
        return await axios.post(url, payload);
    } catch (error) {
        console.error('Error fetching data for url: ', url, 'Error', error.message);
        throw error;
    }
};

const fetchPostDataWithoutReqWithAuth = async (uri) => {
    const token = localStorage.getItem('token');
    console.log(token);
    const url = `${API_VERSION}${uri}`;
    console.log(url);
    try {
        return await axios.post(url, null,{
            headers: {
                "accept": "*/*",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};

const deleteAlbumWithAuth = async (uri) => {
    const token = localStorage.getItem('token');
    console.log(token);
    const url = `${API_VERSION}${uri}`;
    console.log(url);
    try {
        return await axios.delete(url,{
            headers: {
                "accept": "*/*",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};

const deleteAlbumPhotosWithAuth = async (uri) => {
    const token = localStorage.getItem('token');
    console.log(token);
    const url = `${API_VERSION}${uri}`;
    console.log(url);
    try {
        return await axios.delete(url,{
            headers: {
                "accept": "*/*",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};

const fetchPostDataWithAuth = async (uri, payload) => {
    console.log(payload);
    const token = localStorage.getItem('token');
    console.log(token);
    const url = `${API_VERSION}${uri}`;
    try {
        return await axios.post(url, payload, {
            headers: {
                "accept": "*/*",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};

const fetchGetDataWithAuth = async (uri) => {
    const token = localStorage.getItem('token');
    const url = `${API_VERSION}${uri}`;
    try {
        return await axios.get(url,{
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};

const fetchPostFileUploadWithAuth = async (uri,formData) => {
    const token = localStorage.getItem('token');
    const url = `${API_VERSION}${uri}`;
    try {
        const response = await axios.post(url, formData, {
        headers: {
          'accept': "*/*",
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      return response;
    } catch (error) {
        console.error("Error fetching data for URL:", url, 'Error', error.message);
        throw error;
    }
};


export default fetchGetData;
export {fetchPostData,fetchPostDataWithAuth,
    fetchPostDataWithoutReqWithAuth,fetchGetDataWithAuth,
    fetchPostFileUploadWithAuth, deleteAlbumWithAuth, deleteAlbumPhotosWithAuth};