import React, { useEffect, useState } from 'react'
import { BookbaseUrl } from './axiosInstance';

const Home = () => {

    const [bookForm, setBookForm] = useState({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        Id: ""
    });

    const [updating, setUpdating] = useState(false);

    const [bookList, setBookList] = useState([]);

    const handleFormChange = (e) => {

        const {name, value} = e.target;
        setBookForm((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async () => {
        try {

            if(!updating) {

                if(!bookForm.BookTitle || !bookForm.BookName || !bookForm.Author || !bookForm.SellingPrice) {
                    alert("All fields are required");
                }
                
                const data = await BookbaseUrl.post('/addbook', bookForm);
                if(data?.Success) {
                    alert(data.Message);
                    getAllBookList();
                    setBookForm({
                        BookName: "",
                        BookTitle: "",
                        Author: "",
                        SellingPrice: "",
                        Id: "",
                    });
                }
            }
            else {
                const data = await BookbaseUrl.put('/updatebook', bookForm);
                if(data?.Success) {
                    alert(data.Message);
                    getAllBookList();
                    setBookForm({
                        BookName: "",
                        BookTitle: "",
                        Author: "",
                        SellingPrice: "",
                        Id: "",
                    });
                    setUpdating(false)
                }
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleDelete = async (id) => {
        try {
            const data = await BookbaseUrl.post("deletebook", {Id: id})

            if(data?.Success) {
                alert(data?.Message)
                getAllBookList();
            }
        } catch (error) {
            console.log(error);
            
        }
    }

    const handleUpdate = async (data) => {
        setBookForm({
            BookName: data?.BookName,
            BookTitle: data?.BookTitle,
            Author: data?.Author,
            SellingPrice: data?.SellingPrice,
            Id: data?._id
        })

        setUpdating(true);
    }

    const getAllBookList = async () => {
        try {
            const {data} = await BookbaseUrl.get("booklists");
            setBookList(data?.BookList);
            console.log('booklist', data);
            
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        getAllBookList();
    }, [])

  return (
    <div className='w-full px-5 min-h-[calc(100vh - 60px)]'>
        <div className='w-full grid grid-cols-5 gap-3'>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Title</label>
                <input type="text" name='BookTitle' value={bookForm.BookTitle} onChange={handleFormChange} placeholder='Book title' className='w-full border-2 text-gray-500 border-gray-200 rounded-md outline-none h-8 px-2' />
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Book Name</label>
                <input type="text" name='BookName' value={bookForm.BookName} onChange={handleFormChange} placeholder='Book Name' className='w-full border-2 text-gray-500 border-gray-200 rounded-md outline-none h-8 px-2' />
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Author</label>
                <input type="text" name='Author' value={bookForm.Author} onChange={handleFormChange} placeholder='Book Author' className='w-full border-2 text-gray-500 border-gray-200 rounded-md outline-none h-8 px-2' />
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Selling price</label>
                <input type="text" name='SellingPrice' value={bookForm.SellingPrice} onChange={handleFormChange} placeholder='Selling price' className='w-full border-2 text-gray-500 border-gray-200 rounded-md outline-none h-8 px-2' />
            </div>
            <div className='w-full flex flex-col gap-2'>
                <label htmlFor="">Published date</label>
                <input type="date" name='BookName' value={bookForm.BookName} onChange={handleFormChange} placeholder='Published date' className='w-full border-2 text-gray-500 border-gray-200 rounded-md outline-none h-8 px-2' />
            </div>
        </div>
        <div className='w-full flex justify-end py-5'>
            <button onClick={handleSubmit} className='bg-gray-700 text-white h-9 w-22 rounded-md cursor-pointer'>
                Submit
            </button>
        </div>

        <div className='w-full mt-10'>
            <div className='w-full'>

                <table className='w-full bg-white divide-y divide-gray-200'>
                    <thead>
                        <tr>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Book title</th>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Book Name</th>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Book Author</th>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Selling price</th>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Published date</th>
                            <th className='tracking-wider px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase'>Actions</th>
                        </tr>
                    </thead>
                    <tbody className='w-full bg-white divide-y divide-gray-200'>
                        {bookList.map((book, index) => {
                        <tr className='hover:bg-gray-200'>
                            <td className='px-6 py-3 whitespace-nowrap'>{book?.BookName}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book?.BookTitle}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book?.Author}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>{book?.SellingPrice}</td>
                            <td className='px-6 py-3 whitespace-nowrap'>
                                <button onClick={() => handleDelete(book._id)}>Edit</button>
                                <button onClick={() => handleUpdate(book)}>Delete</button>
                            </td>
                        </tr>
                        })}
                    </tbody>
                </table>

            </div>
        </div>
    </div>
  )
}

export default Home