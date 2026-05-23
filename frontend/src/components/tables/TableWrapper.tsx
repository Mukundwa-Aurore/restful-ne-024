import { getObjValue } from '../../lib/utils';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import EmptyView from '../EmptyView';
import LoadingView from '../LoadingView';
import { Column, CustomTable } from './Table';

// Function to sort the data based on the given payload
function sortData(
    data: any[], // Array of data to be sorted
    payload: { sortBy: string | null; reversed: boolean; search?: string; dateRange?: [Date | null, Date | null] }, // Sorting payload
) {
    const { sortBy, reversed, search } = payload;

    // Filter the data based on the search query
    if (search) {
        data = data.filter((item) => {
            return item.name.toLowerCase().includes(search.toLowerCase());
        });
    }

    // If no sortBy value is provided, return the data as is
    if (!sortBy) {
        return data;
    }

    // Sort the data based on the sortBy value and the reversed flag
    return [...data].sort((a, b) => {
        return reversed
            ? String(JSON.stringify(getObjValue(sortBy, b))).localeCompare(String(JSON.stringify(getObjValue(sortBy, a))))
            : String(JSON.stringify(getObjValue(sortBy, a))).localeCompare(String(JSON.stringify(getObjValue(sortBy, b))));
    });
}

export interface RowContext<T = any> {
    /**
     * Whether the row is selected or not
     */
    selected: boolean;
    /**
     * String value of the cell
     */
    value: string;
    /**
     * Full row data
     */
    row: T;
    /**
     * All the rows in the table
     */
    rows: T[];
}

interface TableWrapperProps<T = any> {
    /**
     * Custom class name for the table wrapper
     */
    className?: string;
    /**
     * Table columns
     */
    columns: Column<T>[];
    /**
     * Array of data to be displayed in the table
     */
    data: T[];
    /**
     * Title of the Wrapper
     */
    title?: string;
    /**
     * description of the table
     */
    description?: string;
    /**
     * empty message to be displayed when there is no data
     */
    emptyMessage?: string;
    /**
     * loading message to be displayed when data is being fetched
     */
    loadingMessage?: string;
    /**
     * error message to be displayed when there is an error fetching data   
     */
    errorMessage?: string;
    /**
     * Function that resets the table data to its original state before filtering and sorting and searching ...
     */
    reset?: () => void;
    /**
     * Function to set the data of the table
     */
    setData?: React.Dispatch<React.SetStateAction<T[]>>;
    /**
     * A function that returns filters to be displayed on the right side of the search bar
     * @param data Original table data
     * @param sortedData Filtered and sorted data that is being currently displayed in the table
     * @param setData Function to set the data of the table
     * @param reset Function to reset the table to its original state
     * @returns
     */
    filters?: (
        data: any[],
        sortedData: any[],
        setData?: React.Dispatch<React.SetStateAction<any[]>>,
        reset?: () => void,
    ) => React.ReactNode[] | React.ReactNode;
    /**
     * Whether the table is filterable by date or not
     * @default false
     */
    filterableByDate?: boolean;
    actions?: React.ReactNode;
    error?: boolean;
    loading?: boolean;
    errorFetching?: boolean;
    refresh?: () => void;
    onEdit?: (row: any) => void;
    onDelete?: (id: number) => void;
}

const TableWrapper = ({
    columns,
    data: originalData,
    className,
    title,
    loadingMessage,
    errorMessage,
    filters,
    actions,
    // setData,
    reset: dataReset,
    loading,
    error,
    errorFetching = false,
    onEdit,
    onDelete,
}: TableWrapperProps) => {
    const [search, setSearch] = useState<string>('');
    const [selection, setSelection] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<string | null>(null);
    const [reverseSortDirection, setReverseSortDirection] = useState(false);
    const [page, setPage] = useState<number>(1);
    const [data, setData] = useState<any[]>([]);

    const reset = useCallback(() => {
        setSearch('');
        setSelection([]);
        setSortBy(null);
        setReverseSortDirection(false);
        setPage(1);
        if (dataReset) {
            dataReset();
            setData(originalData); // Reset data to the original data
        }
    }, [originalData, dataReset]);

    useEffect(() => {
        !!originalData && setData(originalData);
    }, [originalData]);

    useEffect(() => {
        setPage(1);
        setSortBy(null);
        setReverseSortDirection(false);
    }, [search]);

    const sortedData = useMemo<any[]>(() => {
        return sortData(data, { sortBy, reversed: reverseSortDirection, search });
    }, [sortBy, reverseSortDirection, data, search]);

    const onSort = (key: string) => {
        if (sortBy === key && reverseSortDirection) {
            setSortBy(null);
            setReverseSortDirection(false);
            return;
        }
        if (sortBy === key) {
            setReverseSortDirection((current) => !current);
        } else {
            setSortBy(key);
            setReverseSortDirection(false);
        }
    };

    return (
        <div className=''>
            {/* HEADER */}
            <div className="flex flex-col flex-wrap lg:flex-row lg:justify-between gap-2 items-center">
                <div className="flex flex-row gap-2 items-center">
                    <h1 className="text-2xl font-semibold">{title}</h1>
                </div>
                {/* SEARCH + OTHER FILTERS */}
                <div className="flex flex-row flex-wrap items-center gap-2 h-fit">
                    {data.length !== 0 && (
                        <div className="flex flex-row items-center rounded-md h-full max-h-[40px] bg-color-a4 px-4 lg:py-4 gap-2 border">
                            <IoSearchOutline className="stroke-[#5D6E8B]" />
                            <input
                                type="text"
                                placeholder={'Search here...'}
                                onChange={(e) => setSearch(e.target.value)}
                                value={search}
                                className="grow border-none outline-none bg-transparent h-full"
                            />
                        </div>
                    )}
                    <div className="flex flex-col md:flex-row gap-2 md:items-center">
                        {!!filters && filters(originalData, sortedData, setData, reset)}
                        {actions && actions}
                    </div>
                </div>
            </div>
            {loading ? (
                <LoadingView message={loadingMessage ?? "Loading data ..."} />
            ) : error ? (
                <EmptyView message={errorMessage ?? "Error fetching data"} />
            ) : (
                <CustomTable
                    errorFetching={errorFetching}
                    data={data}
                    loading={loading}
                    columns={columns}
                    className={className}
                    selection={selection}
                    setSelection={setSelection}
                    sortedData={sortedData}
                    sortBy={sortBy}
                    reverseSortDirection={reverseSortDirection}
                    onSort={onSort}
                    page={page}
                    setPage={setPage}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            )}
        </div>
    );
};

export default TableWrapper;