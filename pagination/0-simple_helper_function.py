#!/usr/bin/env python3
"""Provide a helper for calculating pagination indexes."""


def index_range(page: int, page_size: int) -> tuple[int, int]:
    """Return the start index and exclusive end index for a page."""
    start = (page - 1) * page_size
    end = start + page_size
    return start, end
