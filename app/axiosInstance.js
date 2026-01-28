import axios from 'axios';

export const BookbaseUrl = axios.create({
    baseUrl: "http://localhost:8000/book"
});