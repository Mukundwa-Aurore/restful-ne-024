import { Helmet } from "react-helmet";
import { Column } from "../../components/tables/Table";
import TableWrapper from "../../components/tables/TableWrapper";
import useBooks from "../../hooks/useBooks";
import { generatePageTitle } from "../../lib/utils";
import { Book } from "../../types";
import { useState } from "react";
import BookForm from "../../components/BookForm";
import { Button, Modal } from "@mantine/core";
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { notifications } from "@mantine/notifications";

const columns: Column<Book>[] = [
    {
        title: "ID",
        key: "id"
    },
    {
        title: "Name",
        key: "name"
    },
    {
        title: "Author",
        key: "author",
    },
    {
        title: "Publisher",
        key: "publisher",
    },
    {
        title: "Publication Year",
        key: "publicationYear",
    },
    {
        title: "Subject",
        key: "subject"
    },
    {
        title: "Actions",
        key: "actions",
        render: (book: Book, onEdit: (book: Book) => void, onDelete: (id: number) => void) => (
            <div className="flex gap-2">
                <Button
                    size="xs"
                    variant="outline"
                    color="blue"
                    onClick={() => onEdit(book)}
                    leftSection={<PencilIcon className="w-4 h-4" />}
                >
                    Edit
                </Button>
                <Button
                    size="xs"
                    color="red"
                    variant="outline"
                    onClick={() => onDelete(book.id)}
                    leftSection={<TrashIcon className="w-4 h-4" />}
                >
                    Delete
                </Button>
            </div>
        )
    }
]

export default function Books() {
    const { isLoading, books, error, addBook, updateBook, deleteBook } = useBooks();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);

    const handleEdit = (book: Book) => {
        setSelectedBook(book);
        setIsEditModalOpen(true);
    };

    const handleDelete = (id: number) => {
        setSelectedBook(books?.find(b => b.id === id) || null);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (selectedBook) {
            try {
                await deleteBook(selectedBook.id);
                notifications.show({
                    title: "Success",
                    message: "Book deleted successfully",
                    color: "green",
                });
                setIsDeleteModalOpen(false);
            } catch (error) {
                notifications.show({
                    title: "Error",
                    message: "Failed to delete book",
                    color: "red",
                });
            }
        }
    };

    const handleAddBook = async (bookData: Omit<Book, "id" | "createdAt" | "updatedAt">) => {
        try {
            await addBook(bookData);
            notifications.show({
                title: "Success",
                message: "Book added successfully",
                color: "green",
            });
        } catch (error) {
            notifications.show({
                title: "Error",
                message: "Failed to add book",
                color: "red",
            });
        }
    };

    const handleEditBook = async (bookData: Omit<Book, "id" | "createdAt" | "updatedAt">) => {
        if (selectedBook) {
            try {
                await updateBook(selectedBook.id, bookData);
                notifications.show({
                    title: "Success",
                    message: "Book updated successfully",
                    color: "green",
                });
            } catch (error) {
                notifications.show({
                    title: "Error",
                    message: "Failed to update book",
                    color: "red",
                });
            }
        }
    };

    return (
        <>
            <Helmet>
                <title>{generatePageTitle("Books")}</title>
            </Helmet>
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Books</h1>
                    <p className="text-gray-600">Manage your library books</p>
                </div>
                <Button
                    onClick={() => setIsAddModalOpen(true)}
                    leftSection={<PlusIcon className="w-5 h-5" />}
                    color="blue"
                >
                    Add Book
                </Button>
            </div>
            <TableWrapper
                columns={columns}
                data={books ?? []}
                loading={isLoading}
                error={error}
                title="Books"
                description="List of books in the Library"
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Add Book Modal */}
            <BookForm
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleAddBook}
                mode="add"
            />

            {/* Edit Book Modal */}
            {selectedBook && (
                <BookForm
                    isOpen={isEditModalOpen}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        setSelectedBook(null);
                    }}
                    onSubmit={handleEditBook}
                    initialValues={{
                        name: selectedBook.name,
                        author: selectedBook.author,
                        publisher: selectedBook.publisher,
                        publicationYear: selectedBook.publicationYear,
                        subject: selectedBook.subject,
                    }}
                    mode="edit"
                />
            )}

            {/* Delete Confirmation Modal */}
            <Modal
                opened={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title={<h3 className="text-lg font-semibold text-red-600">Delete Book</h3>}
                centered
                size="sm"
            >
                <p className="text-gray-600 mb-6">
                    Are you sure you want to delete "<span className="font-semibold">{selectedBook?.name}</span>"?
                    This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={() => setIsDeleteModalOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        color="red"
                        onClick={confirmDelete}
                        leftSection={<TrashIcon className="w-4 h-4" />}
                    >
                        Delete
                    </Button>
                </div>
            </Modal>
        </>
    )
}
