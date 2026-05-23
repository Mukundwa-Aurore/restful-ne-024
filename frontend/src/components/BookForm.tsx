import { Button, Modal, TextInput, NumberInput } from "@mantine/core";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Book } from "../types";
import { useState, useEffect } from "react";

interface BookFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (book: Omit<Book, "id" | "createdAt" | "updatedAt">) => void;
    initialValues?: Omit<Book, "id" | "createdAt" | "updatedAt">;
    mode: "add" | "edit";
}

export default function BookForm({ isOpen, onClose, onSubmit, initialValues, mode }: BookFormProps) {
    const [name, setName] = useState("");
    const [author, setAuthor] = useState("");
    const [publisher, setPublisher] = useState("");
    const [publicationYear, setPublicationYear] = useState<number>(new Date().getFullYear());
    const [subject, setSubject] = useState("");

    useEffect(() => {
        if (initialValues) {
            setName(initialValues.name);
            setAuthor(initialValues.author);
            setPublisher(initialValues.publisher);
            setPublicationYear(initialValues.publicationYear);
            setSubject(initialValues.subject);
        } else {
            resetForm();
        }
    }, [initialValues]);

    const resetForm = () => {
        setName("");
        setAuthor("");
        setPublisher("");
        setPublicationYear(new Date().getFullYear());
        setSubject("");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, author, publisher, publicationYear, subject });
        resetForm();
        onClose();
    };

    return (
        <Modal
            opened={isOpen}
            onClose={onClose}
            title={<h3 className="text-lg font-semibold text-gray-900">{mode === "add" ? "Add New Book" : "Edit Book"}</h3>}
            centered
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <TextInput
                    label="Book Name"
                    placeholder="Enter book name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <TextInput
                    label="Author"
                    placeholder="Enter author name"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <TextInput
                    label="Publisher"
                    placeholder="Enter publisher name"
                    required
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                />
                <NumberInput
                    label="Publication Year"
                    placeholder="Enter publication year"
                    required
                    min={1000}
                    max={new Date().getFullYear()}
                    value={publicationYear}
                    onChange={(val) => setPublicationYear(val ?? new Date().getFullYear())}
                />
                <TextInput
                    label="Subject"
                    placeholder="Enter subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />
                <div className="flex justify-end gap-3 mt-6">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        leftSection={<XMarkIcon className="w-4 h-4" />}
                    >
                        Cancel
                    </Button>
                    <Button type="submit" color="blue">
                        {mode === "add" ? "Add Book" : "Update Book"}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}