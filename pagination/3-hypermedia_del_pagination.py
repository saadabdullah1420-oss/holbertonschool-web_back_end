#!/usr/bin/env python3
"""Paginate baby names using indexes that stay fixed after deletion."""

import csv
from typing import Dict, List, Optional


class Server:
    """Serve pages from an indexed dataset of popular baby names."""

    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self) -> None:
        """Initialize the dataset and index caches."""
        self.__dataset: Optional[List[List[str]]] = None
        self.__indexed_dataset: Optional[Dict[int, List[str]]] = None

    def dataset(self) -> List[List[str]]:
        """Load the CSV rows once and skip the header."""
        if self.__dataset is None:
            with open(self.DATA_FILE, newline="", encoding="utf-8") as f:
                reader = csv.reader(f)
                next(reader, None)
                self.__dataset = list(reader)
        return self.__dataset

    def indexed_dataset(self) -> Dict[int, List[str]]:
        """Map each original row index to its data."""
        if self.__indexed_dataset is None:
            self.__indexed_dataset = dict(enumerate(self.dataset()))
        return self.__indexed_dataset

    def get_hyper_index(
        self, index: Optional[int] = None, page_size: int = 10
    ) -> Dict:
        """Return a page of available rows starting at the requested index."""
        if index is None:
            index = 0

        limit = len(self.dataset())
        assert type(index) is int and 0 <= index < limit
        assert type(page_size) is int and page_size > 0

        rows = self.indexed_dataset()
        data = []
        cursor = index

        while cursor < limit and len(data) < page_size:
            if cursor in rows:
                data.append(rows[cursor])
            cursor += 1

        while cursor < limit and cursor not in rows:
            cursor += 1

        return {
            "index": index,
            "data": data,
            "page_size": len(data),
            "next_index": cursor if cursor < limit else None,
        }
