/* eslint-disable react-hooks/exhaustive-deps */
import useSWR, { mutate } from "swr";
import axios from "../lib/axios.config";
import { Book } from "../types";


/**
 * A function to provide books to the application
 * @description A hook to provide books to the application
 * @returns @type {{books: Book[] | undefined, isLoading: boolean, error: Error | null, addBook: (book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>, updateBook: (id: number, book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>, deleteBook: (id: number) => Promise<void>}}
 */
export default function useBooks() {

    const { data: books, isLoading, error } = useSWR<Book[]>("/books", async (url: string) => {
        const { data } = await axios.get(url);
        return data.books;
    });

    const addBook = async (book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => {
        await axios.post("/books", book);
        mutate("/books");
    };

    const updateBook = async (id: number, book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => {
        await axios.put(`/books/${id}`, book);
        mutate("/books");
    };

    const deleteBook = async (id: number) => {
        await axios.delete(`/books/${id}`);
        mutate("/books");
    };

    return {
        books,
        isLoading,
        error,
        addBook,
        updateBook,
        deleteBook,
    }
}