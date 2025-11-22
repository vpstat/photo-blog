'use client';

import { useState, useEffect } from 'react';
import { DayPicker, DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import 'react-day-picker/dist/style.css';
import styles from './DateFilter.module.css';

export default function DateFilter() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const [range, setRange] = useState<DateRange | undefined>();
    const [isOpen, setIsOpen] = useState(false);
    const [fromInput, setFromInput] = useState('');
    const [toInput, setToInput] = useState('');

    useEffect(() => {
        const start = searchParams.get('start');
        const end = searchParams.get('end');
        if (start && end) {
            setRange({ from: new Date(start), to: new Date(end) });
            setFromInput(format(new Date(start), 'yyyy-MM-dd'));
            setToInput(format(new Date(end), 'yyyy-MM-dd'));
        } else {
            setFromInput('');
            setToInput('');
            setRange(undefined);
        }
    }, [searchParams]);

    const handleSelect = (range: DateRange | undefined) => {
        setRange(range);
        if (range?.from && range?.to) {
            updateRange(range.from, range.to);
            setIsOpen(false);
        } else if (!range) {
            clearFilter();
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'from' | 'to') => {
        const value = e.target.value;
        if (type === 'from') setFromInput(value);
        else setToInput(value);

        if (type === 'from' && value && toInput) {
            updateRange(new Date(value), new Date(toInput));
        } else if (type === 'to' && fromInput && value) {
            updateRange(new Date(fromInput), new Date(value));
        }
    };

    const updateRange = (from: Date, to: Date) => {
        const params = new URLSearchParams(searchParams);
        params.set('start', from.toISOString());
        params.set('end', to.toISOString());
        router.push(`${pathname}?${params.toString()}`);
    }

    const clearFilter = () => {
        setRange(undefined);
        setFromInput('');
        setToInput('');
        const params = new URLSearchParams(searchParams);
        params.delete('start');
        params.delete('end');
        router.push(`${pathname}?${params.toString()}`);
        setIsOpen(false);
    }

    return (
        <div className={styles.container}>
            <div className={styles.inputs}>
                <input
                    type="date"
                    value={fromInput}
                    onChange={(e) => handleInputChange(e, 'from')}
                    className={styles.dateInput}
                    placeholder="From"
                />
                <span className={styles.separator}>to</span>
                <input
                    type="date"
                    value={toInput}
                    onChange={(e) => handleInputChange(e, 'to')}
                    className={styles.dateInput}
                    placeholder="To"
                />
            </div>
            <button
                className={styles.button}
                onClick={() => setIsOpen(!isOpen)}
                title="Open Calendar"
            >
                📅
            </button>

            {isOpen && (
                <div className={styles.popup}>
                    <DayPicker
                        mode="range"
                        selected={range}
                        onSelect={handleSelect}
                        styles={{
                            head_cell: { color: 'var(--color-text-secondary)' },
                            day: { color: 'var(--color-text-primary)' },
                            caption: { color: 'var(--color-accent)' },
                        }}
                        modifiersStyles={{
                            selected: {
                                backgroundColor: 'var(--color-accent)',
                                color: 'white'
                            }
                        }}
                    />
                    <div className={styles.actions}>
                        <button onClick={clearFilter} className={styles.clearButton}>Clear</button>
                        <button onClick={() => setIsOpen(false)} className={styles.closeButton}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
